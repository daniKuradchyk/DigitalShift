/**
 * Contenido de «Trabaja con nosotros».
 * Cómo se trabaja sale del método y las condiciones que ya publica la web (home.ts, faqs.ts).
 * Es una candidatura abierta: si algún día hay un puesto concreto, sus condiciones se dicen aquí.
 */
import type { SceneKey } from "@/components/experience/stage";
import { CONTACT } from "@/config/contact";

export const CAREERS_HERO = {
  kicker: "Trabaja con nosotros / Candidatura abierta",
  title: ["Falta una pieza.", "¿Cómo te llamas?"],
  lead: "Hacemos software a medida para empresas, desde Sevilla. Hoy no hay vacantes publicadas. Preséntate igual.",
  cta: "Escribe tu nombre",
} as const;

export const CAREERS_CAPTIONS: Partial<Record<SceneKey, string>> = {
  gap: "Fig. 01 — 98 cubos puestos. Faltan 27.",
  under: "Fig. 02 — El mismo cubo, desde abajo.",
  plank: "Fig. 03 — También son 27 cubos. No entran.",
};

export const IN_PLACE = {
  tag: "Lo que ya está",
  title: "Visto desde aquí, no falta nada.",
  rows: [
    "El alcance se cierra antes de escribir una línea.",
    "Cada quince días se enseña lo construido.",
    "El código se revisa, pasa pruebas automáticas y se despliega por etapas.",
    "Con IA cuando aporta, sin IA cuando no.",
  ],
  stack: "Next.js / React / PostgreSQL / Prisma / n8n / Make",
} as const;

export const NOT_A_FIT = {
  tag: "Lo que no encaja",
  title: "Mejor no, si…",
  rows: [
    "quieres empezar antes de entender el problema.",
    "te incomoda enseñar algo a medio hacer.",
    "te molesta que revisen tu trabajo.",
    "quieres IA en todo, aporte o no.",
  ],
  end: "No encajar no es ser peor. Es tener otra forma.",
} as const;

/** El abecedario español tiene 27 letras: las mismas que cubos la pieza que le falta al logo. */
export const ALPHABET = "abcdefghijklmnñopqrstuvwxyz";

export const YOUR_NAME = {
  tag: "Lo que falta",
  title: ["El abecedario tiene 27 letras.", "El hueco, 27 cubos."],
  label: "¿Cómo te llamas?",
  next: "Seguir",
  count: (n: number) => {
    if (n === 0) return "Cada letra distinta coloca un cubo.";
    return n === ALPHABET.length ? "Las tienes todas. Eso es un pangrama." : "Las repetidas no cuentan. Nadie llega a 27.";
  },
} as const;

export const APPLY = {
  tag: (first: string) => (first ? `La pieza de ${first}` : "Tu pieza"),
  title: ["Tu nombre la empieza.", "Lo que has hecho la llena."],
  lead: "Quedan dos datos obligatorios: qué haces y tu correo. Ni teléfono, ni foto, ni carta de presentación.",
  /** Primera capa de información (LOPDGDD, art. 11). El resto está en /legal/privacidad#candidaturas: tienen que decir lo mismo. */
  legal: [
    `Responsable: Daniil Kuradchik Pekarskaya (Qubelia). Finalidad: valorar tu candidatura. Base jurídica: medidas precontractuales a petición tuya e interés legítimo en guardarla si puedes encajar más adelante. Destinatarios: solo los proveedores de la web y del correo, algunos en Estados Unidos. Conservación: doce meses como máximo. Derechos: acceso, rectificación, supresión y los demás que explica la política de privacidad, en ${CONTACT.email}.`,
    "Puedes oponerte a que la guardemos: escríbenos y la borramos. No incluyas DNI, foto ni datos de salud.",
  ],
  done: (first: string) => `Recibido, ${first}.`,
  cubes: (n: number) => {
    const left = ALPHABET.length - n;
    if (left === 0) return "Los 27 cubos son tuyos: has escrito un pangrama.";
    const yours = n === 1 ? "Un cubo es tuyo." : `${n} cubos son tuyos.`;
    return `${yours} ${left === 1 ? "El que faltaba lo ponemos" : `Los ${left} que faltaban los ponemos`} nosotros.`;
  },
  after: (email: string) =>
    `Leemos tu candidatura con calma y, si hay encaje, te escribimos a ${email}. Si la descartamos, la borramos. Como máximo la guardamos doce meses.`,
} as const;
