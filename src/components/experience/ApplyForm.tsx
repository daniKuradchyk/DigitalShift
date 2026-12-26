"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { CONTACT } from "@/config/contact";
import { APPLY, YOUR_NAME } from "@/content/careers";
import {
  CV_MAX_MB,
  checkApplication,
  checkCv,
  type ApplicationErrors,
  type ApplicationField,
} from "@/lib/careers";
import { pushToDataLayer } from "@/lib/gtm";
import { StageGrab } from "./motion";
import { stageBus } from "./stage";

const ORDER: ApplicationField[] = ["name", "message", "email", "link", "cv", "privacyRead"];

/** Qué letra va en cada celda, en el orden de `pack` (stage.ts). A la vista, las que más llevan los nombres. */
const CELLS = "dbijkahncsplfweqrmtvgñxoyuz";

/** Celda que le toca a una letra. Las tildes no cuentan y la ñ tiene la suya. */
function cellOf(char: string) {
  const plain = char === "ñ" ? char : char.normalize("NFD").replace(/\p{M}/gu, "");
  const cell = plain ? CELLS.indexOf(plain) : -1;
  if (cell >= 0) return { cell, glyph: plain.toUpperCase() };
  // Otros alfabetos: cada letra cae siempre en la misma celda y se imprime tal cual.
  return /\p{L}/u.test(char) ? { cell: char.codePointAt(0)! % CELLS.length, glyph: char.toUpperCase() } : null;
}

/** Letras distintas de un texto, un bit por celda, y qué se imprime en cada una. */
function lettersOf(text: string) {
  let mask = 0;
  for (const char of text.toLowerCase().normalize("NFC")) {
    const found = cellOf(char);
    if (!found) continue;
    mask |= 1 << found.cell;
    stageBus.glyphs[found.cell] = found.glyph;
  }
  return mask;
}

function countBits(mask: number) {
  let n = 0;
  for (let m = mask; m; m &= m - 1) n++;
  return n;
}

let pen: CanvasRenderingContext2D | null = null;
/** El cubo de una letra sale del final de lo escrito. */
function aimFrom(field: HTMLInputElement | HTMLTextAreaElement) {
  pen ??= document.createElement("canvas").getContext("2d");
  const box = field.getBoundingClientRect();
  const { fontWeight, fontSize, fontFamily } = getComputedStyle(field);
  let written = 0;
  if (pen) {
    pen.font = `${fontWeight} ${fontSize} ${fontFamily}`;
    written = pen.measureText(field.value.split("\n").pop() ?? "").width;
  }
  // El mensaje salta de línea; el nombre no, y al llenarse el cursor se queda al final.
  stageBus.fromX = box.left + (field.tagName === "INPUT" ? Math.min(written, box.width) : written % Math.max(1, box.width));
  stageBus.fromY = box.top + box.height / 2;
}

/* Candidatura. Primero el nombre, con el cubo en primer plano: cada letra distinta sale de donde se
   escribe y ocupa su celda. Después, lo demás; el mensaje sigue poniendo letras. Al enviar llegan, lisas, las que faltan. */
export default function ApplyForm() {
  const pathname = usePathname();
  const formRef = useRef<HTMLFormElement>(null);
  const rest = useRef<HTMLDivElement>(null);
  const story = useRef<HTMLTextAreaElement>(null);
  const cvInput = useRef<HTMLInputElement>(null);
  const received = useRef<HTMLDivElement>(null);
  const receivedTitle = useRef<HTMLHeadingElement>(null);
  const cubesLine = useRef<HTMLParagraphElement>(null);
  const wanted = useRef(0);
  const placing = useRef(0);
  const sending = useRef(false);
  const [ready, setReady] = useState(false);
  const [first, setFirst] = useState("");
  const [cubes, setCubes] = useState(0);
  const [cvName, setCvName] = useState("");
  const [errors, setErrors] = useState<ApplicationErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [message, setMessage] = useState("");
  /** Correo de quien la ha enviado: con él se confirma a dónde se contestará. */
  const [done, setDone] = useState("");

  // De uno en uno, aunque el nombre llegue pegado o lo rellene el navegador.
  function placeNext() {
    const left = wanted.current & ~stageBus.letters;
    stageBus.letters |= left & -left;
    placing.current = left ? window.setTimeout(placeNext, 60) : 0;
  }

  function sync(field?: HTMLInputElement | HTMLTextAreaElement) {
    if (!formRef.current) return;
    const data = new FormData(formRef.current);
    const name = String(data.get("name") ?? "").trim();
    if (field) aimFrom(field);
    wanted.current = lettersOf(`${name} ${data.get("message") ?? ""}`);
    stageBus.letters &= wanted.current;
    if (!placing.current) placeNext();
    setFirst(name.split(/\s+/)[0]);
    setCubes(countBits(wanted.current));
  }

  // Sin JavaScript el botón está apagado: un envío nativo no sabría enseñar la respuesta.
  useEffect(() => {
    setReady(true);
    // Al volver atrás, el navegador repone lo que ya estaba escrito y el currículum elegido.
    sync();
    const kept = cvInput.current?.files?.[0];
    if (kept) pickCv(kept);
    return () => {
      window.clearTimeout(placing.current);
      placing.current = 0;
      stageBus.letters = 0;
      stageBus.slot = 0;
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Enviada: se ve el cubo con lo que ha puesto quien escribe y, de la frase que lo cuenta, salen los que faltaban.
  useEffect(() => {
    if (!done) return;
    // Sin desplazamiento suave: el resultado mide mucho menos que el formulario y se vería pasar el pie.
    received.current?.scrollIntoView({ block: "start", behavior: "instant" });
    receivedTitle.current?.focus({ preventScroll: true });
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const missing = still ? [] : [...CELLS].map((_, i) => i).filter((i) => !((wanted.current >>> i) & 1));
    const gap = Math.min(130, 1800 / missing.length);
    const timers = missing.map((cell, n) =>
      window.setTimeout(() => {
        const from = cubesLine.current?.getBoundingClientRect();
        if (from) {
          stageBus.fromX = from.left + Math.min(from.width, 480) * 0.55;
          stageBus.fromY = from.top + from.height / 2;
        }
        stageBus.glyphs[cell] = "";
        stageBus.letters |= 1 << cell;
      }, 800 + n * gap),
    );
    // Con el último en su sitio, la onda.
    timers.push(window.setTimeout(() => (stageBus.slot = 1), still ? 900 : 800 + missing.length * gap + 700));
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [done]);

  function goOn() {
    story.current?.focus({ preventScroll: true });
    rest.current?.scrollIntoView({ block: "start" });
  }

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (sending.current) return;
    sync(); // por si el navegador ha rellenado el nombre sin avisar
    const formEl = ev.currentTarget;
    const form = new FormData(formEl);
    const text = (name: string) => String(form.get(name) ?? "").replace(/\r\n?/g, "\n").trim();
    const picked = form.get("cv");
    const cv = picked instanceof File && picked.name ? picked : null;
    const reject = (found: ApplicationErrors) => {
      setErrors(found);
      setStatus("error");
      setMessage("Revisa los campos marcados.");
      const wrong = ORDER.find((name) => found[name]);
      const target = formEl.querySelector<HTMLElement>(`[name="${wrong}"]`);
      target?.focus({ preventScroll: true });
      // El nombre tiene pantalla propia, con el cubo: se vuelve a su comienzo. Los demás, al centro: arriba los taparía la cabecera.
      if (wrong === "name") formEl.firstElementChild?.scrollIntoView({ block: "start" });
      else target?.scrollIntoView({ block: "center" });
    };
    const found = checkApplication({
      name: text("name"),
      email: text("email"),
      link: text("link"),
      message: text("message"),
      cv,
      privacyRead: form.has("privacyRead"),
    });
    if (Object.keys(found).length > 0) return reject(found);

    sending.current = true;
    setErrors({});
    setStatus("loading");
    setMessage("Enviando la candidatura…");
    const res = await fetch("/api/careers", { method: "POST", body: form, signal: AbortSignal.timeout?.(180_000) }).catch(() => null);
    const result = res ? ((await res.json().catch(() => null)) as { ok?: boolean; message?: string; errors?: ApplicationErrors } | null) : null;
    sending.current = false;
    if (res?.ok && result?.ok) {
      pushToDataLayer({ event: "job_application_success", page_path: pathname });
      setDone(text("email"));
    } else {
      setStatus("error");
      setErrors(result?.errors ?? {});
      setMessage(result?.message ?? `No se ha podido enviar. Inténtalo de nuevo o escríbenos a ${CONTACT.email}.`);
    }
  }

  const field = (name: ApplicationField, note?: string) => ({
    "aria-invalid": Boolean(errors[name]), // explícito: sin él, la casilla sin marcar se anuncia como errónea
    "aria-describedby": [errors[name] && `ap-${name}-error`, note].filter(Boolean).join(" ") || undefined,
    onInput: (e: React.FormEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      if (errors[name]) {
        setErrors((prev) => ({ ...prev, [name]: undefined }));
        setMessage("");
      }
      if (name === "name" || name === "message") sync(e.currentTarget);
    },
  });
  const problem = (name: ApplicationField) =>
    errors[name] ? (
      <span id={`ap-${name}-error`} className="xp-field__error">
        {errors[name]}
      </span>
    ) : null;

  // Se guarda una copia al elegirlo: si después el PDF cambia, se mueve o venía de Drive, el navegador se niega a enviarlo.
  async function pickCv(file?: File) {
    const error = file && checkCv(file);
    if (errors.cv) setMessage("");
    setCvName(file?.name ?? "");
    setErrors((prev) => ({ ...prev, cv: error }));
    if (!file || error) return;
    const bytes = await file.arrayBuffer().catch(() => null);
    const input = cvInput.current;
    if (input?.files?.[0] !== file) return; // mientras tanto, ha elegido otro o lo ha quitado
    if (bytes) {
      const copy = new DataTransfer();
      copy.items.add(new File([bytes], file.name, { type: file.type }));
      input.files = copy.files;
    } else {
      input.value = "";
      setCvName("");
      setErrors((prev) => ({ ...prev, cv: "No se puede leer. Vuelve a elegirlo" }));
    }
  }

  const noScript = (
    <noscript>
      <p className="xp-form__status">
        El formulario necesita JavaScript. Escríbenos a <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
      </p>
    </noscript>
  );

  if (done) {
    return (
      <div ref={received} className="xp-received">
        <div className="xp-hold" data-stage="seal" aria-hidden />
        <div className="xp-sheet">
          <h2 ref={receivedTitle} className="xp-d" tabIndex={-1}>
            {APPLY.done(first)}
          </h2>
          <p ref={cubesLine} className="xp-received__cubes xp-d">
            {APPLY.cubes(cubes)}
          </p>
          <p>{APPLY.after(done)}</p>
          <Link href="/" className="xp-link">
            Volver a la portada <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form ref={formRef} aria-label="Candidatura" method="post" noValidate onSubmit={onSubmit}>
      <div className="xp-name">
        <div className="xp-hold" data-stage="name" aria-hidden />
        <div className="xp-hold xp-hold--end" data-stage="name" aria-hidden />
        <div className="xp-name__in">
          <StageGrab />
          <div className="xp-sheet">
            <p className="xp-tag">{YOUR_NAME.tag}</p>
            <h2 className="xp-d">
              <span>{YOUR_NAME.title[0]}</span> <span>{YOUR_NAME.title[1]}</span>
            </h2>
            <label htmlFor="nombre">{YOUR_NAME.label}</label>
            <input
              id="nombre"
              name="name"
              type="text"
              autoComplete="name"
              enterKeyHint="next"
              maxLength={120}
              placeholder=" "
              required
              className="xp-d"
              onKeyDown={(e) => {
                // 229: en Safari, el Intro que confirma una palabra en japonés o chino.
                if (e.key !== "Enter" || e.nativeEvent.isComposing || e.keyCode === 229) return;
                e.preventDefault(); // aún quedan datos: Intro sigue, no envía
                if (first) goOn();
              }}
              {...field("name", "nombre-nota")}
            />
            {problem("name")}
            <span id="nombre-nota" className="sr-only">
              Cada letra distinta de tu nombre coloca un cubo.
            </span>
            {/* El recuento es un adorno: leído en voz alta, interrumpiría con cada tecla. */}
            <p className="xp-name__count" aria-hidden>
              <span>{`${String(cubes).padStart(2, "0")}/27`}</span>
              <span>{YOUR_NAME.count(cubes)}</span>
            </p>
            {noScript}
            <button type="button" className="xp-btn xp-btn--invert xp-btn--sm xp-name__next" data-on={first ? "" : undefined} onClick={goOn}>
              <span>{YOUR_NAME.next}</span>
              <span className="xp-btn__arrow" aria-hidden>
                ↓
              </span>
            </button>
          </div>
        </div>
      </div>

      <div ref={rest} className="xp-piece" data-stage="piece">
        <div className="xp-hold" data-stage="piece" aria-hidden />
        <p className="xp-tag">{APPLY.tag(first)}</p>
        <h2 className="xp-d">
          <span>{APPLY.title[0]}</span> <span>{APPLY.title[1]}</span>
        </h2>
        <p className="xp-piece__lead">{APPLY.lead}</p>

        <div className="xp-field xp-field--wide">
          <textarea ref={story} id="ap-message" name="message" rows={3} placeholder=" " required {...field("message", "ap-message-note")} />
          <label htmlFor="ap-message">Qué haces y algo que hayas hecho *</label>
          {problem("message")}
          <span id="ap-message-note" className="xp-field__note">
            Cuenta qué parte pusiste tú. Con tres frases basta.
          </span>
        </div>
        <div className="xp-field">
          <input id="ap-email" name="email" type="email" autoComplete="email" maxLength={254} placeholder=" " required {...field("email")} />
          <label htmlFor="ap-email">Correo *</label>
          {problem("email")}
        </div>
        <div className="xp-field">
          <input id="ap-link" name="link" type="text" inputMode="url" autoComplete="url" maxLength={500} placeholder=" " {...field("link")} />
          <label htmlFor="ap-link">Enlace: GitHub, LinkedIn…</label>
          {problem("link")}
        </div>
        <div className="xp-file">
          <input
            ref={cvInput}
            id="ap-cv"
            name="cv"
            type="file"
            accept="application/pdf,.pdf"
            aria-invalid={Boolean(errors.cv)}
            aria-describedby={errors.cv ? "ap-cv-error" : undefined}
            onChange={(e) => pickCv(e.target.files?.[0])}
          />
          <label htmlFor="ap-cv">
            <span className="xp-file__name">{cvName || "Currículum"}</span>
            <span className="xp-file__hint">{cvName ? "Cambiar" : `PDF, hasta ${CV_MAX_MB} MB`}</span>
          </label>
          {cvName && (
            <button
              type="button"
              className="xp-file__clear"
              onClick={() => {
                if (cvInput.current) cvInput.current.value = "";
                pickCv(undefined);
                cvInput.current?.focus();
              }}
            >
              Quitar el currículum
            </button>
          )}
          {problem("cv")}
        </div>

        {/* Trampa para bots: un campo que una persona no ve ni rellena. */}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

        <div className="xp-piece__send">
          <div className="xp-hold" data-stage="seal" aria-hidden />
          <div className="xp-sheet xp-form__foot">
            <label className="xp-check">
              <input type="checkbox" name="privacyRead" required {...field("privacyRead")} />
              <span>
                He leído la{" "}
                <a href="/legal/privacidad#candidaturas" target="_blank" rel="noopener">
                  información sobre protección de datos
                </a>
                .
              </span>
            </label>
            {problem("privacyRead")}
            <button type="submit" className="xp-btn xp-btn--invert" disabled={!ready} aria-disabled={status === "loading"}>
              <span>{status === "loading" ? "Enviando…" : "Enviar candidatura"}</span>
              <span className="xp-btn__arrow" aria-hidden>
                ↗
              </span>
            </button>
            {noScript}
            <p className="xp-form__status" role="status" aria-live="polite" data-state={status}>
              {message}
            </p>
            {APPLY.legal.map((text) => (
              <p key={text} className="xp-form__legal">
                {text}
              </p>
            ))}
          </div>
        </div>
      </div>
    </form>
  );
}
