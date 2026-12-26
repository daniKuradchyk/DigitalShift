import type { SceneKey, StageTheme } from "./stage";

export type ThemeName = "dia" | "noche";

export const THEME_KEY = "qubelia-tema";
export const THEME_EVENT = "qubelia:tema";

/* Azules tomados del logo: sombra, medio y luz. */
const BRAND = ["#1d3691", "#4067e4", "#7c9bff"] as const;
/* Sobre el panel azul de contacto el cubo pasa a blanco y la pieza a marino. */
const ON_BLUE_BODY = ["#aebcf2", "#e3e9ff", "#ffffff"] as const;
const ON_BLUE_PIECE = ["#050919", "#0d1638", "#1b2960"] as const;

/* Los fondos deben coincidir con --bg y --cta-bg de globals.css. */
export const STAGE_THEMES: Record<ThemeName, StageTheme> = {
  dia: {
    bg: "#f1f2f5",
    bgAlt: "#2747d6",
    body: BRAND,
    accent: ["#050919", "#0f1a40", "#22306b"],
    bodyAlt: ON_BLUE_BODY,
    accentAlt: ON_BLUE_PIECE,
    shadow: 0.34,
    haze: 0.15,
  },
  noche: {
    bg: "#05070f",
    bgAlt: "#2747d6",
    body: BRAND,
    accent: ["#8b96b8", "#d9dff0", "#ffffff"],
    bodyAlt: ON_BLUE_BODY,
    accentAlt: ON_BLUE_PIECE,
    shadow: 0.9,
    haze: 0,
  },
};

export const CAPTIONS: Record<SceneKey, string> = {
  hero: "Fig. 01 — Un sistema casi completo. Falta una pieza.",
  cloud: "Fig. 02 — Herramientas sueltas.",
  layers: "Fig. 03 — Tres capas: interfaz, reglas y datos.",
  flow: "Fig. 04 — El dato entra una vez y llega a todos los sistemas.",
  columns: "Fig. 05 — Cada tarea en su columna; cada persona, con su permiso.",
  window: "Fig. 06 — Rápida, clara y sencilla de mantener.",
  floor: "",
  cta: "Fig. 07 — La pieza que falta.",
  gap: "",
  under: "",
  plank: "",
  name: "",
  piece: "",
  seal: "",
  alminar: "",
  giralda: "",
  torre: "",
  mark: "",
  whole: "",
  open: "",
  out: "",
};

/** Tema activo: el que fijó el script de cabecera en <html data-theme>. */
export function currentTheme(): ThemeName {
  if (typeof document === "undefined") return "dia";
  return document.documentElement.dataset.theme === "noche" ? "noche" : "dia";
}

/**
 * Se ejecuta en <head>, antes de pintar: sin él la página parpadearía en claro
 * a quien eligió «noche». Manda la elección guardada y, si no hay, el sistema.
 */
export const THEME_COLOR: Record<ThemeName, string> = { dia: "#f1f2f5", noche: "#05070f" };

export const THEME_BOOT = `(function(){var s=null;try{s=localStorage.getItem(${JSON.stringify(THEME_KEY)});}catch(e){}var t=s==="dia"||s==="noche"?s:(window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches?"noche":"dia");document.documentElement.dataset.theme=t;var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content",t==="noche"?${JSON.stringify("#05070f")}:${JSON.stringify("#f1f2f5")});})();`;
