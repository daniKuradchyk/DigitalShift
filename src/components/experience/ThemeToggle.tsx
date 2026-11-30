"use client";

import { useEffect, useRef, useState } from "react";
import { THEME_COLOR, THEME_EVENT, THEME_KEY, currentTheme, type ThemeName } from "./themes";

type TransitionDocument = Document & {
  startViewTransition?: (update: () => void) => { finished: Promise<void> };
};

/* Conmutador Día/Noche. El tema nuevo se abre en círculo desde el propio botón. */
export default function ThemeToggle({ className = "" }: { className?: string }) {
  // Hasta montar no se sabe el tema real (lo fija un script en <head>): se pinta neutro.
  const [theme, setTheme] = useState<ThemeName | null>(null);
  const turn = useRef(0); // cuál es la última transición lanzada

  useEffect(() => {
    setTheme(currentTheme());
    const sync = (e: Event) => setTheme((e as CustomEvent<ThemeName>).detail);
    window.addEventListener(THEME_EVENT, sync);
    return () => window.removeEventListener(THEME_EVENT, sync);
  }, []);

  function apply(next: ThemeName) {
    document.documentElement.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLOR[next]);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      /* modo privado: el tema vale solo para esta visita */
    }
    window.dispatchEvent(new CustomEvent<ThemeName>(THEME_EVENT, { detail: next }));
  }

  function toggle(e: React.MouseEvent<HTMLButtonElement>) {
    const next: ThemeName = currentTheme() === "noche" ? "dia" : "noche";
    const doc = document as TransitionDocument;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!doc.startViewTransition || still) {
      apply(next);
      return;
    }
    const r = e.currentTarget.getBoundingClientRect();
    const root = document.documentElement;
    root.style.setProperty("--vt-x", `${r.left + r.width / 2}px`);
    root.style.setProperty("--vt-y", `${r.top + r.height / 2}px`);
    root.dataset.themeSwitch = "";
    const mine = ++turn.current;
    doc.startViewTransition(() => apply(next)).finished.finally(() => {
      // Con dos clics seguidos, solo la última transición retira la marca.
      if (turn.current === mine) delete root.dataset.themeSwitch;
    });
  }

  const night = theme === "noche";
  return (
    <button
      type="button"
      className={`xp-theme ${className}`.trim()}
      onClick={toggle}
      aria-label="Tema de noche"
      aria-pressed={theme === null ? undefined : night}
    >
      <span className="xp-theme__track" aria-hidden>
        <span className="xp-theme__knob" />
      </span>
      {/* Las dos etiquetas están siempre; el CSS enseña la del tema activo.
          Así el botón sale bien desde el primer pintado, antes de hidratar. */}
      <span className="xp-theme__label" aria-hidden>
        <span data-for="dia">Día</span>
        <span data-for="noche">Noche</span>
      </span>
    </button>
  );
}
