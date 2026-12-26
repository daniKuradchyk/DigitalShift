"use client";

import { createElement, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  animate,
  motion,
  MotionConfig,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { trackContactChannelClick, type ContactChannel } from "@/lib/gtm";
import { stageBus } from "./stage";

type Tag = "span" | "p" | "h1" | "h2" | "h3" | "div";

/* ── Raíz: quien pide menos movimiento se queda sin desplazamientos ─ */
export function MotionRoot({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/* ── Palabras que suben desde detrás de una máscara ──────────────── */
export function Rise({
  as = "span",
  id,
  text,
  className = "",
  delay = 0,
  step = 0.06,
  eager = false,
  by = "word",
}: {
  as?: Tag;
  id?: string;
  text: string;
  className?: string;
  delay?: number;
  step?: number;
  /** "char" parte letra a letra: solo para palabras sueltas muy grandes. */
  by?: "word" | "char";
  /** En portada: animación CSS que arranca sola, sin esperar a que cargue el JavaScript. */
  eager?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const chars = by === "char";
  const words = chars ? Array.from(text) : text.split(" ");
  return createElement(
    as,
    {
      ref,
      id,
      className: `xp-rise ${eager ? "is-eager" : ""} ${className}`.replace(/\s+/g, " ").trim(),
      "data-in": seen ? "" : undefined,
      // Letra a letra solo se usa de adorno (el nombre gigante del pie): no se lee.
      "aria-hidden": chars ? true : undefined,
    },
    words.flatMap((word, i) => {
      const wait = `${delay + i * step}s`;
      return [
        <span className="xp-rise__w" key={i}>
          <span style={{ transitionDelay: wait, animationDelay: wait }}>{word}</span>
        </span>,
        !chars && i < words.length - 1 ? " " : null,
      ];
    }),
  );
}

/* ── Bloque que aparece al entrar en pantalla ────────────────────── */
export function Fade({
  as = "div",
  className = "",
  delay = 0,
  eager = false,
  children,
}: {
  as?: Tag | "li" | "section" | "dl";
  className?: string;
  delay?: number;
  eager?: boolean;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -6% 0px" });
  return createElement(
    as,
    {
      ref,
      className: `xp-fade ${eager ? "is-eager" : ""} ${className}`.replace(/\s+/g, " ").trim(),
      "data-in": seen ? "" : undefined,
      style: delay ? { transitionDelay: `${delay}s`, animationDelay: `${delay}s` } : undefined,
    },
    children,
  );
}

/* ── Texto que se enciende palabra a palabra con el scroll ───────── */
function ScrubWord({ progress, from, to, children }: { progress: MotionValue<number>; from: number; to: number; children: string }) {
  const opacity = useTransform(progress, [from, to], [0.22, 1]);
  return <motion.span style={{ opacity }}>{children}</motion.span>;
}

export function ScrubText({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.86", "end 0.42"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {words.flatMap((word, i) => [
        <ScrubWord key={i} progress={scrollYProgress} from={i / words.length} to={Math.min(1, (i + 2) / words.length)}>
          {word}
        </ScrubWord>,
        " ",
      ])}
    </p>
  );
}

/* ── Botón magnético; con `slot`, además encaja la pieza del cubo ── */
export function Magnetic({
  href,
  className = "",
  slot = false,
  onClick,
  children,
}: {
  href: string;
  className?: string;
  slot?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  const still = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.5 });
  // El rectángulo se mide al entrar: después el botón ya está desplazado por el propio efecto.
  const rest = useRef<DOMRect | null>(null);
  const engage = (on: boolean) => {
    if (slot) stageBus.slot = on ? 1 : 0;
  };
  useEffect(() => () => engage(false), []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <motion.a
      href={href}
      className={className}
      style={{ x: sx, y: sy }}
      onClick={onClick}
      onPointerEnter={(e) => {
        rest.current = e.currentTarget.getBoundingClientRect();
        engage(true);
      }}
      onPointerMove={(e) => {
        const r = rest.current;
        if (still || e.pointerType !== "mouse" || !r) return;
        x.set((e.clientX - (r.left + r.width / 2)) * 0.32);
        y.set((e.clientY - (r.top + r.height / 2)) * 0.42);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
        engage(false);
      }}
      onFocus={() => engage(true)}
      onBlur={() => engage(false)}
    >
      {children}
    </motion.a>
  );
}

/* ── Zona para girar la pieza con el ratón o el dedo ─────────────── */
export function StageGrab() {
  const last = useRef<{ x: number; y: number; t: number } | null>(null);
  const release = () => {
    last.current = null;
    stageBus.dragging = false;
    stageBus.velYaw = Math.max(-9, Math.min(9, stageBus.velYaw));
  };
  return (
    <div
      className="xp-grab"
      data-cursor="Gira"
      aria-hidden
      onPointerDown={(e) => {
        if (e.button !== 0) return; // solo el botón principal: el derecho abre el menú del navegador
        e.currentTarget.setPointerCapture(e.pointerId);
        last.current = { x: e.clientX, y: e.clientY, t: performance.now() };
        stageBus.dragging = true;
        stageBus.velYaw = 0;
      }}
      onPointerMove={(e) => {
        const p = last.current;
        if (!p) return;
        const now = performance.now();
        const dx = e.clientX - p.x;
        const dy = e.clientY - p.y;
        const turn = dx * 0.008;
        stageBus.dragYaw += turn;
        stageBus.dragPitch = Math.max(-0.45, Math.min(0.5, stageBus.dragPitch + dy * 0.004));
        stageBus.velYaw = turn / (Math.max(8, now - p.t) / 1000);
        last.current = { x: e.clientX, y: e.clientY, t: now };
      }}
      onPointerUp={release}
      onPointerCancel={release}
      onLostPointerCapture={release}
    />
  );
}

/* ── La portada se aleja y se apaga cuando la pieza estalla ──────── */
export function Drift({ className = "", children }: { className?: string; children: React.ReactNode }) {
  const still = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, -120]);
  const opacity = useTransform(scrollY, [80, 560], [1, 0]);
  return (
    <motion.div className={className} style={still ? undefined : { y, opacity }}>
      {children}
    </motion.div>
  );
}

/* ── Enlace de contacto que avisa a la analítica ─────────────────── */
export function TrackedLink({
  channel,
  placement,
  href,
  className = "",
  children,
}: {
  channel: ContactChannel;
  placement: string;
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  return (
    <a
      href={href}
      className={className}
      onClick={() => trackContactChannelClick({ channel, href, placement, pagePath: pathname })}
    >
      {children}
    </a>
  );
}

/* ── Cifra que cuenta al entrar en pantalla ──────────────────────── */
const thousands = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

export function Counter({ to, prefix = "", suffix = "" }: { to: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -6% 0px" });
  const still = useReducedMotion();
  const final = prefix + thousands(to) + suffix;
  useEffect(() => {
    const node = ref.current;
    if (!seen || !node || still) return;
    const controls = animate(0, to, {
      duration: 1.7,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        node.textContent = prefix + thousands(Math.round(v)) + suffix;
      },
      onComplete: () => {
        node.textContent = final;
      },
    });
    return () => controls.stop();
  }, [seen, still, to, prefix, suffix, final]);
  return <span ref={ref}>{final}</span>;
}

/* ── Cursor de acompañamiento (solo con ratón) ───────────────────── */
export function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 520, damping: 38, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 520, damping: 38, mass: 0.35 });
  const [enabled, setEnabled] = useState(false);
  const [big, setBig] = useState(false);
  const [label, setLabel] = useState("");

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setEnabled(true);
    let last = false;
    let lastText = "";
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const target = e.target as Element | null;
      const over = !!target?.closest?.("a, button, input, textarea, select, summary");
      const text = (target?.closest?.("[data-cursor]") as HTMLElement | null)?.dataset.cursor ?? "";
      if (over !== last) {
        last = over;
        setBig(over);
      }
      if (text !== lastText) {
        lastText = text;
        setLabel(text);
      }
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);

  if (!enabled) return null;
  return (
    <motion.div
      className="xp-cursor"
      data-big={big ? "" : undefined}
      data-label={label ? "" : undefined}
      style={{ x: sx, y: sy }}
      aria-hidden
    >
      <span>{label}</span>
    </motion.div>
  );
}

/* ── Hilo de progreso de lectura ─────────────────────────────────── */
export function Progress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.4 });
  return <motion.div className="xp-progress" style={{ scaleX }} aria-hidden />;
}

/* ── Cabecera: se retira al bajar y vuelve al subir o al recibir foco ─ */
export function NavShell({
  overlay = false,
  pinned = false,
  children,
}: {
  /** En la home va superpuesta a la portada, sin fondo hasta que se baja. */
  overlay?: boolean;
  /** Con el menú abierto no se esconde. */
  pinned?: boolean;
  children: React.ReactNode;
}) {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [top, setTop] = useState(true);
  useMotionValueEvent(scrollY, "change", (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(v > 240 && v > prev);
    setTop(v < 80);
  });
  return (
    <header
      className="xp-nav"
      data-overlay={overlay ? "" : undefined}
      data-hidden={hidden && !pinned ? "" : undefined}
      data-top={top ? "" : undefined}
      onFocusCapture={() => setHidden(false)}
    >
      {children}
    </header>
  );
}

/* ── Hora de Sevilla ─────────────────────────────────────────────── */
export function Clock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("es-ES", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Madrid" });
    const update = () => setTime(fmt.format(new Date()));
    update();
    const id = window.setInterval(update, 20000);
    return () => window.clearInterval(id);
  }, []);
  return <span>{time ? `Sevilla ${time}` : "Sevilla"}</span>;
}

/* ── Nombres en fila que avanzan con el scroll ───────────────────── */
export function Names({ items }: { items: readonly string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x1 = useTransform(scrollYProgress, [0, 1], ["2%", "-38%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], ["-36%", "0%"]);
  const row = [...items, ...items, ...items];
  return (
    <div ref={ref} className="xp-names__rows">
      <motion.p className="xp-names__row xp-d" style={still ? undefined : { x: x1 }}>
        {row.map((n, i) => (
          <span key={i} aria-hidden={i >= items.length || undefined}>
            {n}
          </span>
        ))}
      </motion.p>
      <motion.p className="xp-names__row xp-names__row--ghost xp-d" style={still ? undefined : { x: x2 }} aria-hidden>
        {[...row].reverse().map((n, i) => (
          <span key={i}>{n}</span>
        ))}
      </motion.p>
    </div>
  );
}

/* ── Línea de método que se dibuja al avanzar ────────────────────── */
function Step({ progress, at, title, text }: { progress: MotionValue<number>; at: number; title: string; text: string }) {
  const on = useTransform(progress, [at - 0.12, at], [0.4, 1]);
  const dot = useTransform(progress, [at - 0.08, at], [0.4, 1]);
  return (
    <motion.li style={{ opacity: on }}>
      <motion.span className="xp-method__dot" style={{ scale: dot }} aria-hidden />
      <h3 className="xp-d">{title}</h3>
      <p>{text}</p>
    </motion.li>
  );
}

export function MethodLine({ steps }: { steps: ReadonlyArray<{ title: string; text: string }> }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.82", "end 0.55"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });
  return (
    <div ref={ref} className="xp-method__track">
      {/* --p va de 0 a 1; el CSS decide si la línea crece a lo ancho o a lo alto */}
      <motion.span className="xp-method__line" style={{ "--p": progress } as React.CSSProperties} aria-hidden />
      <ol className="xp-method__steps">
        {steps.map((s, i) => (
          <Step key={s.title} progress={progress} at={(i + 0.35) / steps.length} title={s.title} text={s.text} />
        ))}
      </ol>
    </div>
  );
}

/* ── Panel de contacto que crece hasta ocupar la pantalla ────────── */
/** `side`: cuánto entra encogido por cada lado (%). Con el texto a la izquierda, menos que su margen: si no, lo corta. */
export function CtaPanel({ id = "contacto", side = 12, children }: { id?: string; side?: number; children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.12"] });
  const clipPath = useTransform(scrollYProgress, (v) => {
    const k = 1 - Math.min(1, Math.max(0, v));
    // El tope en svh es para ventanas bajas: ahí el 9 % de la sección pasaba del titular y lo dejaba fuera del azul.
    return `inset(min(${k * 9}%, ${k * 20}svh) ${k * side}% 0% round ${k * 56}px ${k * 56}px 0px 0px)`;
  });
  return (
    <section ref={ref} id={id} className="xp-cta">
      <motion.div className="xp-cta__bg" style={still ? undefined : { clipPath }} aria-hidden />
      {children}
    </section>
  );
}
