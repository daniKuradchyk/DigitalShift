/** «Qué es Qubelia» (/sobre-qubelia). */
import type { SceneKey } from "@/components/experience/stage";

export const ABOUT_CAPTIONS: Partial<Record<SceneKey, string>> = {
  mark: "Fig. 01 — El logo, en 125 cubos.",
  whole: "Fig. 02 — El mismo cubo, completo.",
  cta: "Fig. 03 — La pieza que falta.",
};

export const ABOUT_HERO = {
  title: ["Qué es", "Qubelia."],
  lead: "Una empresa de software a medida con base en Sevilla, para empresas de toda España. Construye la parte que le falta a tu operativa y la conecta con los programas que ya usas.",
} as const;

export const ABOUT_MARK = {
  tag: "El logo",
  title: "Cubo, con Q.",
  text: "Es una Q hecha con un cubo al que le falta una pieza. Tu empresa ya tiene un ERP, un correo y unas hojas de cálculo. Lo que falta es el programa que los une, y eso es lo que construimos.",
} as const;

export const ABOUT_PRICES = {
  tag: "Qué hacemos",
  title: "Cuatro servicios, con su precio.",
  note: "El importe exacto se cierra antes de empezar. Así trabajamos",
  link: { label: "en Sevilla", href: "/area/sevilla" },
} as const;

export const ABOUT_VOWS = [
  {
    title: "Siempre",
    rows: [
      "El alcance, el plazo y el precio, por escrito antes de empezar.",
      "El código, los datos y los accesos, a tu nombre desde el primer día.",
      "Una demostración cada quince días.",
      "Cada cifra ajena del blog, con su fuente.",
    ],
  },
  {
    title: "Nunca",
    rows: [
      "Un proyecto sin un problema claro que resolver.",
      "Un rediseño que solo cambie la imagen.",
      "Lo más barato a costa de dejarlo mal.",
      "Inteligencia artificial donde basta una regla.",
    ],
  },
] as const;
