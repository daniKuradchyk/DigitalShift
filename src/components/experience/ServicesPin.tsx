"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { SERVICES } from "@/content/home";

const SCENES = ["layers", "flow", "columns", "window"] as const;
/** Altura de scroll de cada servicio, en vh. Debe coincidir con .xp-svc en el CSS. */
const ROW_VH = 110;

/* Servicios fijados en pantalla: al avanzar cambia el título activo
   y la pieza se reordena para dibujar cada servicio. */
export default function ServicesPin() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const bar = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.4 });

  // El título cambia justo a mitad de camino entre dos anclas de escena,
  // que es cuando la pieza está a medio reordenar.
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const total = SERVICES.length * ROW_VH;
    const focus = v * (total - 100) + 50;
    setActive(Math.min(SERVICES.length - 1, Math.max(0, Math.floor(focus / ROW_VH))));
  });

  const current = SERVICES[active];

  return (
    <section ref={ref} id="servicios" className="xp-svc" aria-labelledby="xp-svc-title">
      <div className="xp-svc__sticky">
        <div className="xp-svc__head">
          <h2 id="xp-svc-title" className="xp-tag">
            Servicios
          </h2>
          <p className="xp-svc__count" aria-hidden>
            <span>{String(active + 1).padStart(2, "0")}</span>
            <span className="xp-svc__bar">
              <motion.span style={{ scaleX: bar }} />
            </span>
            <span>{String(SERVICES.length).padStart(2, "0")}</span>
          </p>
        </div>

        <ul className="xp-svc__list xp-d">
          {SERVICES.map((s, i) => (
            <li key={s.href} data-active={i === active ? "" : undefined}>
              {i === active && <motion.span layoutId="xp-svc-mark" className="xp-svc__mark" aria-hidden />}
              <Link href={s.href}>{s.title}</Link>
              {/* El texto de los cuatro servicios está siempre en el documento, no solo el del activo
                  (en móvil los inactivos se ocultan a la vista, pero siguen ahí). */}
              <span className="sr-only">
                . {s.text} {s.fig}
              </span>
            </li>
          ))}
        </ul>

        <div className="xp-svc__detail" aria-hidden>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="xp-svc__text">{current.text}</p>
              <p className="xp-svc__fig">{current.fig}</p>
              <Link href={current.href} className="xp-link" tabIndex={-1}>
                Explorar el servicio <span aria-hidden>→</span>
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Anclas de escena: una pantalla de scroll por servicio. */}
      <div className="xp-svc__anchors" aria-hidden>
        {SCENES.map((scene) => (
          <div key={scene} data-stage={scene} />
        ))}
      </div>
    </section>
  );
}
