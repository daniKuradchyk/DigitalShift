"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "framer-motion";
import {
  ACADEMY_CAPTIONS,
  ACADEMY_CTA,
  ACADEMY_HERO,
  EXAM,
  FIT,
  LESSON,
  LINE,
  SIGNATURE,
  SYLLABUS,
  TURNS,
} from "@/content/academy";
import ContactPanel from "./ContactPanel";
import VoxelStage from "./VoxelStage";
import { Cursor, Drift, Fade, Magnetic, MotionRoot, Progress, Rise, StageGrab } from "./motion";
import { stageBus, type SceneKey } from "./stage";

/** Cambia la cartela de una figura cuando a la figura le pasa algo. */
type Note = (scene: SceneKey, text: string) => void;

/** La celda de la pieza que mira al frente, arriba del todo: la que firma quien lee. */
const MINE = 23;
const GLYPHS = [...LINE.slice(0, MINE), SIGNATURE, ...LINE.slice(MINE)];
const AGENT = GLYPHS.map((_, cell) => cell).filter((cell) => cell !== MINE);

/** De los 27 cubos de la pieza, los 15 que se ven de frente, de abajo arriba: uno por acierto. */
const PASS = [0, 2, 5, 7, 8, 9, 11, 14, 16, 17, 18, 20, 23, 25, 26];
const SCORE = GLYPHS.map((_, cell) => String(PASS.indexOf(cell) + 1));

/** Pone los cubos uno a uno. Salen del final de `from`. Devuelve cómo pararlo y vaciar la pieza. */
function write(cells: number[], from: Element, every: number, done: () => void) {
  let next = 0;
  const id = window.setInterval(() => {
    if (next === cells.length) {
      window.clearInterval(id);
      done();
      return;
    }
    const box = from.getBoundingClientRect();
    stageBus.fromX = box.right;
    stageBus.fromY = box.top + box.height / 2;
    stageBus.letters |= 1 << cells[next++];
  }, every);
  return () => {
    window.clearInterval(id);
    stageBus.letters = 0;
  };
}

/** Lo que tarda en caer un cubo, en ms. Al encajar `slot`, una onda recorre la pieza. */
const FALL = 750;

function Rows({ rows, big = false }: { rows: readonly string[]; big?: boolean }) {
  return (
    <Fade>
      <ul className={big ? "xp-rows xp-rows--big xp-d" : "xp-rows"}>
        {rows.map((row) => (
          <li key={row}>{row}</li>
        ))}
      </ul>
    </Fade>
  );
}

/* ── Portada: el agente escribe 26 cubos y el último lo pone quien lee ── */
function Cover({ note }: { note: Note }) {
  const still = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const here = useInView(ref);
  const [turn, setTurn] = useState<keyof typeof TURNS>("agent");

  useEffect(() => {
    if (here) note("gap", TURNS[turn].fig);
  }, [here, turn, note]);

  useEffect(() => {
    if (!here) return;
    stageBus.glyphs = GLYPHS;
    let stop = () => {};
    // Espera a que el cubo termine de montarse.
    const wait = window.setTimeout(() => {
      stop = write(AGENT, ref.current!.querySelector("h1 .xp-rise")!, still ? 0 : 90, () => setTurn("you"));
    }, still ? 0 : 2000);
    return () => {
      window.clearTimeout(wait);
      stop();
      setTurn("agent");
    };
  }, [here, still]);

  useEffect(() => {
    if (turn !== "signed") return;
    const close = window.setTimeout(() => (stageBus.slot = 1), FALL);
    const open = window.setTimeout(() => (stageBus.slot = 0), FALL * 2);
    return () => {
      window.clearTimeout(close);
      window.clearTimeout(open);
      stageBus.slot = 0;
    };
  }, [turn]);

  const sign = (e: React.MouseEvent<HTMLElement>) => {
    // Con teclado no hay puntero: el cubo sale del propio botón.
    const box = e.currentTarget.getBoundingClientRect();
    stageBus.fromX = e.detail ? e.clientX : box.right;
    stageBus.fromY = e.detail ? e.clientY : box.top + box.height / 2;
    stageBus.letters |= 1 << MINE;
    setTurn("signed");
  };

  return (
    <section ref={ref} className="xp-hero" data-stage="gap" aria-labelledby="xp-title">
      <StageGrab />
      {turn === "you" && <div className="xp-grab" data-cursor="Firma" onClick={sign} aria-hidden />}
      <Drift className="xp-hero__main">
        <h1 id="xp-title">
          <span className="xp-hero__kicker">{ACADEMY_HERO.kicker}</span>{" "}
          <span className="xp-hero__title xp-d">
            <Rise text={ACADEMY_HERO.title[0]} delay={0.3} eager />{" "}
            <Rise text={ACADEMY_HERO.title[1]} delay={0.46} className="xp-hero__l2" eager />
          </span>
        </h1>
        <div className="xp-hero__row">
          <Fade as="p" className="xp-hero__lead" delay={0.8} eager>
            {ACADEMY_HERO.lead}
          </Fade>
          <Fade delay={0.95} eager>
            <Magnetic href="#temario" className="xp-btn">
              <span>{ACADEMY_HERO.cta}</span>
              <span className="xp-btn__arrow" aria-hidden>
                ↓
              </span>
            </Magnetic>
          </Fade>
        </div>
      </Drift>
      <div className="xp-hero__foot">
        <span>Desliza</span>
        <span className="xp-hero__scroll" aria-hidden />
        <button
          type="button"
          className="xp-hero__hint"
          aria-disabled={turn !== "you"}
          onClick={turn === "you" ? sign : undefined}
        >
          {turn === "you" && <span className="sr-only">{TURNS.you.alt} </span>}
          {TURNS[turn].hint}
        </button>
        <span className="sr-only" role="status">
          {turn === "signed" && TURNS.signed.alt}
        </span>
      </div>
    </section>
  );
}

const SCENES = ["cloud", "layers", "columns", "flow", "window", "hero"] as const;
/** Altura de scroll de cada módulo, en vh. Debe coincidir con .xp-aca__plan en el CSS. */
const ROW_VH = 110;

/* ── Temario fijado: «Te llevas» no se mueve; cambia lo que te llevas ── */
function Syllabus() {
  const still = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const here = useInView(ref);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const bar = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.4 });
  const { modules } = SYLLABUS;

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const focus = v * (modules.length * ROW_VH - 100) + 50;
    setActive(Math.min(modules.length - 1, Math.max(0, Math.floor(focus / ROW_VH))));
  });

  // El último módulo ensaya la publicación: la pieza entra, se comprueba y vuelve a salir.
  const rehearse = here && !still && SCENES[active] === "hero";
  useEffect(() => {
    if (!rehearse) return;
    // No sale del todo: en el móvil chocaría con el contador.
    const id = window.setInterval(() => (stageBus.slot = stageBus.slot === 1 ? 0.35 : 1), 2200);
    stageBus.slot = 0.35;
    return () => {
      window.clearInterval(id);
      stageBus.slot = 0;
    };
  }, [rehearse]);

  return (
    <section ref={ref} id="temario" className="xp-svc xp-aca__plan" aria-labelledby="xp-plan-title">
      <div className="xp-svc__sticky">
        <div className="xp-svc__head">
          <h2 id="xp-plan-title" className="xp-tag">
            {SYLLABUS.tag}
          </h2>
          <p className="xp-svc__count" aria-hidden>
            <span>{String(active + 1).padStart(2, "0")}</span>
            <span className="xp-svc__bar">
              <motion.span style={{ scaleX: bar }} />
            </span>
            <span>{String(modules.length).padStart(2, "0")}</span>
          </p>
        </div>

        <ol className="xp-aca__mods">
          {modules.map((m, i) => (
            <li key={m.name} data-at={i === active ? "on" : i < active ? "past" : "next"}>
              <h3 className="xp-aca__take xp-d">
                <span>{SYLLABUS.lead}</span>{" "}
                <Rise text={m.take} delay={i === active ? 0.18 : 0} step={i === active ? 0.04 : 0} />
              </h3>
              <p className="xp-aca__also">{m.also}</p>
              <div className="xp-aca__lessons">
                <p className="xp-hero__kicker">
                  {m.name} / {m.minutes} min
                </p>
                <ul>
                  {m.lessons.map((lesson) => (
                    <li key={lesson}>{lesson}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* Anclas de escena: una por módulo. */}
      <div className="xp-svc__anchors" aria-hidden>
        {SCENES.map((scene) => (
          <div key={scene} data-stage={scene} />
        ))}
      </div>
    </section>
  );
}

/* ── Una clase en pequeño: el cubo parece terminado hasta que se le da la vuelta ── */
function Lesson({ note }: { note: Note }) {
  const still = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const said = useRef<HTMLParagraphElement>(null);
  const here = useInView(ref, { margin: "-35% 0px" });
  const [answer, setAnswer] = useState<"signed" | "looked" | null>(null);

  useEffect(() => {
    note("under", answer ? LESSON.figTurned : LESSON.fig);
    if (!answer) return;
    const { dragYaw, dragPitch } = stageBus;
    stageBus.velYaw = 0;
    stageBus.dragging = true; // sujeto, o volvería solo a su postura
    const turn = animate(0, 1, {
      duration: still ? 0 : 1.7,
      ease: [0.65, 0, 0.2, 1],
      onUpdate: (v) => {
        stageBus.dragYaw = dragYaw + (-Math.PI - dragYaw) * v;
        stageBus.dragPitch = dragPitch + (1.1 - dragPitch) * v;
      },
    });
    return () => {
      turn.stop();
      stageBus.dragging = false;
    };
  }, [answer, still, note]);

  // Al contestar se van los botones: el foco pasa a la respuesta.
  useEffect(() => {
    if (answer) said.current?.focus({ preventScroll: true });
  }, [answer]);

  // Al salir se suelta el cubo y la pregunta vuelve a estar por contestar.
  useEffect(() => {
    if (here) return () => setAnswer(null);
  }, [here]);

  return (
    <section ref={ref} className="xp-half xp-half--right" data-stage="under" aria-labelledby="xp-lesson">
      <div className="xp-half__in">
        {!answer && <StageGrab />}
        <div className="xp-sheet">
          <p className="xp-tag">{LESSON.tag}</p>
          <Rise as="h2" id="xp-lesson" className="xp-h2 xp-d" text={LESSON.title} />
          <p className="sr-only">{LESSON.alt}</p>
          <div className="xp-aca__ask">
            {!answer && (
              <>
                <button type="button" className="xp-btn" onClick={() => setAnswer("signed")}>
                  {LESSON.sign}
                </button>
                <button type="button" className="xp-btn xp-btn--ghost" onClick={() => setAnswer("looked")}>
                  {LESSON.look}
                </button>
              </>
            )}
            <p ref={said} tabIndex={-1}>
              {answer && LESSON[answer]}
            </p>
          </div>
          <Rows rows={LESSON.rows} />
          <p className="xp-rows__note">{LESSON.note}</p>
        </div>
      </div>
    </section>
  );
}

/* ── Evaluación: a los 15 aciertos la pieza se cierra ────────────── */
function Exam({ note }: { note: Note }) {
  const still = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  // La cartela, en cuanto asoma; la cuenta, cuando el texto llega a su sitio, con el cubo ya montado.
  const near = useInView(ref);
  const here = useInView(ref, { margin: "0px 0px -60% 0px" });

  useEffect(() => {
    if (near) note("gap", EXAM.fig);
  }, [near, note]);

  useEffect(() => {
    if (!here) return;
    stageBus.glyphs = SCORE;
    let close = 0;
    const stop = write(PASS, ref.current!.querySelector("h2")!, still ? 0 : 110, () => {
      close = window.setTimeout(() => (stageBus.slot = 1), still ? 0 : FALL);
    });
    return () => {
      window.clearTimeout(close);
      stop();
      stageBus.slot = 0;
    };
  }, [here, still]);

  return (
    <section className="xp-half" data-stage="gap" aria-labelledby="xp-exam">
      <div ref={ref} className="xp-half__in">
        <div className="xp-sheet">
          <p className="xp-tag">{EXAM.tag}</p>
          <Rise as="h2" id="xp-exam" className="xp-h2 xp-d" text={EXAM.title} />
          <Rows rows={EXAM.rows} />
          <p className="xp-half__end">{EXAM.note}</p>
        </div>
      </div>
    </section>
  );
}

/* Academia. La pieza que le falta al cubo son 27 cubos: el agente escribe 26, uno por carácter de
   una línea de código, y el último lo firma quien lee. */
export default function AcademyExperience() {
  const [captions, setCaptions] = useState(ACADEMY_CAPTIONS);
  const note = useCallback<Note>((scene, text) => setCaptions((prev) => ({ ...prev, [scene]: text })), []);

  return (
    <MotionRoot>
      <div className="xp xp-aca">
        <Progress />
        <VoxelStage first="gap" captions={captions} />
        <Cursor />

        <main id="contenido">
          <Cover note={note} />
          <Syllabus />
          <Lesson note={note} />

          <section className="xp-aca__fit xp-pad" data-stage="out" aria-labelledby="xp-fit">
            <h2 id="xp-fit" className="xp-tag">
              {FIT.tag}
            </h2>
            <div className="xp-aca__sides">
              {FIT.sides.map((side) => (
                <div key={side.word}>
                  <Rise as="h3" className="xp-aca__word xp-d" text={side.word} />
                  <Rows rows={side.rows} big />
                </div>
              ))}
            </div>
          </section>

          <Exam note={note} />

          <ContactPanel title={ACADEMY_CTA.title} lead={ACADEMY_CTA.lead} topic="academy" />
        </main>
      </div>
    </MotionRoot>
  );
}
