"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { CONTACT } from "@/config/contact";
import { TOPICS, type Topic } from "@/content/contact-topics";
import { pushToDataLayer, trackLeadFormSuccess } from "@/lib/gtm";
import { isEmail } from "@/lib/utils";

type Field = "name" | "email" | "phone" | "objective" | "privacyAccepted";
type Errors = Partial<Record<Field, string>>;
type Status = "idle" | "loading" | "ok" | "error";

const BUDGETS = ["Hasta 8.000 €", "8.000–20.000 €", "20.000–50.000 €", "Más de 50.000 €"];
const TIMELINES = ["Lo antes posible", "1–3 meses", "3–6 meses", "Sin prisa, estoy explorando"];
const ORDER: Field[] = ["name", "email", "phone", "objective", "privacyAccepted"];

function validate(form: FormData, consent: boolean, topic: Topic): Errors {
  const e: Errors = {};
  if (!String(form.get("name") || "").trim()) e.name = "Obligatorio";
  const email = String(form.get("email") || "").trim();
  if (!email) e.email = "Obligatorio";
  else if (!isEmail(email)) e.email = "Correo no válido";
  const phone = String(form.get("phone") || "").trim();
  if (phone && phone.replace(/\D/g, "").length < 7) e.phone = "Teléfono no válido";
  if (topic === "project" && !String(form.get("objective") || "").trim()) e.objective = "Obligatorio";
  if (!consent) e.privacyAccepted = "Hay que aceptar la política de privacidad.";
  return e;
}

/* Formulario de contacto de la home. Mismo contrato que el anterior:
   POST /api/contact, mismos nombres de campo y mismos eventos de analítica. */
export default function ContactForm({ topic = "project" }: { topic?: Topic }) {
  const copy = TOPICS[topic];
  const pathname = usePathname();
  const sending = useRef(false);
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [consent, setConsent] = useState(false);

  // Hasta que carga el JavaScript el botón está apagado: un envío nativo
  // mandaría los datos por la URL en lugar de a la API.
  useEffect(() => setReady(true), []);

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (sending.current) return;
    const formEl = ev.currentTarget;
    const form = new FormData(formEl);
    // Recién enviado y vacío: un Intro de más no cambia el «Gracias» por un error.
    if (status === "ok" && ![...form.values()].some((v) => String(v).trim())) return;
    const found = validate(form, consent, topic);
    setErrors(found);
    const first = ORDER.find((name) => found[name]);
    if (first) {
      setStatus("error");
      setMessage("Revisa los campos marcados.");
      formEl.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    sending.current = true;
    setStatus("loading");
    setMessage("");

    const data = Object.fromEntries(form.entries()) as Record<string, string>;
    // La API no tiene campo para el plazo: va al final del mensaje para que no se pierda.
    const timeline = (data.timeline ?? "").trim();
    delete data.timeline;
    if (timeline) data.objective = `${data.objective.trim()}\n\nPlazo deseado: ${timeline}`;

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, topic, privacyAccepted: consent }),
    }).catch(() => null);
    const result = res ? ((await res.json().catch(() => null)) as { ok?: boolean; message?: string } | null) : null;
    if (res?.ok && result?.ok) {
      // Pedir un aviso no es un contacto comercial: no suma en generate_lead.
      if (topic === "academy") {
        pushToDataLayer({ event: "academy_waitlist_success", page_path: pathname });
      } else {
        trackLeadFormSuccess({
          formName: "home_contact_form",
          pagePath: pathname,
          serviceInterest: new URLSearchParams(window.location.search).get("service")?.trim() || undefined,
        });
      }
      setStatus("ok");
      setMessage(copy.sent);
      formEl.reset();
      setConsent(false);
    } else {
      setStatus("error");
      setMessage(result?.message ?? "No se ha podido enviar. Inténtalo de nuevo o escríbenos por correo.");
    }
    sending.current = false;
  }

  // Al corregir un campo se retira su aviso.
  const clear = (name: Field) => setErrors((prev) => (prev[name] ? { ...prev, [name]: undefined } : prev));

  const field = (name: Field) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `cf-${name}-error` : undefined,
    onChange: () => clear(name),
  });
  const hint = (name: Field) =>
    errors[name] ? (
      <span id={`cf-${name}-error`} className="xp-field__error">
        {errors[name]}
      </span>
    ) : null;

  return (
    <form
      id="formulario"
      className="xp-form"
      data-stage="out"
      aria-label={copy.label}
      method="post"
      noValidate
      onSubmit={onSubmit}
    >
      <p className="xp-tag xp-form__title">{copy.title}</p>

      <div className="xp-field">
        <input id="cf-name" name="name" type="text" autoComplete="name" placeholder=" " required {...field("name")} />
        <label htmlFor="cf-name">Nombre *</label>
        {hint("name")}
      </div>
      {topic === "project" && (
        <div className="xp-field">
          <input id="cf-company" name="company" type="text" autoComplete="organization" placeholder=" " />
          <label htmlFor="cf-company">Empresa</label>
        </div>
      )}
      <div className="xp-field">
        <input id="cf-email" name="email" type="email" autoComplete="email" placeholder=" " required {...field("email")} />
        <label htmlFor="cf-email">Correo *</label>
        {hint("email")}
      </div>
      {topic === "project" && (
        <>
          <div className="xp-field">
            <input id="cf-phone" name="phone" type="tel" autoComplete="tel" placeholder=" " {...field("phone")} />
            <label htmlFor="cf-phone">Teléfono (opcional)</label>
            {hint("phone")}
          </div>
          <div className="xp-field xp-field--select">
            <select id="cf-budget" name="budget" defaultValue="">
              <option value="">Sin indicar</option>
              {BUDGETS.map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
            <label htmlFor="cf-budget">Presupuesto orientativo</label>
          </div>
          <div className="xp-field xp-field--select">
            <select id="cf-timeline" name="timeline" defaultValue="">
              <option value="">Sin indicar</option>
              {TIMELINES.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
            <label htmlFor="cf-timeline">Plazo deseado</label>
          </div>
          <div className="xp-field xp-field--wide">
            <textarea id="cf-objective" name="objective" rows={2} placeholder=" " required {...field("objective")} />
            <label htmlFor="cf-objective">Qué proceso quieres resolver *</label>
            {hint("objective")}
          </div>
        </>
      )}

      {/* Trampa para bots: un campo que una persona no ve ni rellena. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div className="xp-form__foot">
        <label className="xp-check">
          <input
            type="checkbox"
            name="privacyAccepted"
            checked={consent}
            onChange={(e) => {
              setConsent(e.target.checked);
              clear("privacyAccepted");
            }}
            aria-invalid={errors.privacyAccepted ? true : undefined}
            aria-describedby={errors.privacyAccepted ? "cf-privacyAccepted-error" : undefined}
          />
          <span>
            He leído y acepto la{" "}
            <a href="/legal/privacidad" target="_blank" rel="noopener">
              política de privacidad
            </a>
            .
          </span>
        </label>
        {hint("privacyAccepted")}

        {/* aria-disabled y no disabled al enviar: un botón apagado pierde el foco y con teclado no se puede reintentar. */}
        <button type="submit" className="xp-btn xp-btn--invert" disabled={!ready} aria-disabled={status === "loading"}>
          <span>{status === "loading" ? "Enviando…" : copy.send}</span>
          <span className="xp-btn__arrow" aria-hidden>
            ↗
          </span>
        </button>
        <noscript>
          <p className="xp-form__status">
            El formulario necesita JavaScript. Escríbenos a <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
          </p>
        </noscript>

        <p className="xp-form__status" role="status" aria-live="polite" data-state={status}>
          {message}
        </p>
        <p className="xp-form__legal">
          Responsable: Daniil Kuradchik Pekarskaya. Finalidad: {copy.purpose}. Derechos: acceso, rectificación y
          supresión en hola@qubelia.es.
        </p>
      </div>
    </form>
  );
}
