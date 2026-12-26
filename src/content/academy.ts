/**
 * Contenido de la academia. Cada módulo se cuenta por lo que se lleva quien lo hace.
 */
import type { SceneKey } from "@/components/experience/stage";

export const ACADEMY_HERO = {
  kicker: "Academia / Curso en preparación",
  title: ["Lo escribe el agente.", "Lo firmas tú."],
  lead: "«Desarrollar con agentes de IA» es un curso online de unas tres horas para quien ya programa y responde de lo que entrega.",
  cta: "Ver el temario",
} as const;

/** Una línea del curso: 26 caracteres, uno por cubo. A la pieza le caben 27 y el que falta lo pone quien lee. */
export const LINE = "filter((p) => p.stock > 0)";
export const SIGNATURE = "tú";

/** Cartela y pie de la portada, según de quién sea el turno. */
export const TURNS = {
  agent: { fig: "Fig. 01 — El agente está escribiendo.", hint: "El último es tuyo" },
  you: {
    fig: "Fig. 01 — 26 cubos son del agente. Falta el tuyo.",
    hint: "Firma en el hueco",
    alt: "En la pantalla hay un cubo al que le falta una pieza: la tuya.",
  },
  signed: { fig: "Fig. 01 — Firmado.", hint: "Arrastra y gíralo", alt: "Firmado. El cubo está completo." },
} as const;

export const SYLLABUS = {
  tag: "Temario",
  lead: "Te llevas",
  modules: [
    {
      take: "un plan de pruebas sacado de una reunión.",
      also: "Y tu primer diagrama de arquitectura, con sus fuentes.",
      name: "Primeros pasos con un agente",
      minutes: 31,
      lessons: [
        "Tu agente y tu panel de trabajo",
        "De la reunión al plan de pruebas",
        "Cómo entender un proyecto desconocido",
      ],
    },
    {
      take: "una guía que leen dos agentes.",
      also: "Y un índice personal de tus proyectos.",
      name: "Memoria del proyecto",
      minutes: 31,
      lessons: [
        "Tu memoria personal y el mapa del equipo",
        "Instrucciones para Codex y Claude Code",
        "Cerrar una sesión y preparar el relevo",
      ],
    },
    {
      take: "un plan revisado y una segunda opinión.",
      also: "Y la especificación que hay detrás.",
      name: "Arquitectura y delegación",
      minutes: 32,
      lessons: [
        "Leer la arquitectura antes de cambiarla",
        "Pide una especificación y un plan al agente",
        "Dos agentes y una revisión",
      ],
    },
    {
      take: "una consulta que lee el inventario y no lo toca.",
      also: "Y una revisión que no tienes que explicar dos veces.",
      name: "Skills, MCP y permisos",
      minutes: 29,
      lessons: ["Crear una skill de revisión", "Conectar una herramienta local con MCP", "Permisos antes de actuar"],
    },
    {
      take: "una prueba que detecta el fallo.",
      also: "Y su corrección. Y un panel para tus proyectos.",
      name: "Implementación y revisión",
      minutes: 29,
      lessons: [
        "Del primer fallo al cambio mínimo",
        "Revisar el cambio y medir su coste",
        "Crear tu panel de proyectos desde cero",
      ],
    },
    {
      take: "una vuelta atrás ya ensayada.",
      also: "Y el ensayo de publicación, comprobado.",
      name: "De los datos a producción",
      minutes: 28,
      lessons: [
        "Conectar y preparar la base de datos",
        "Ensayar la entrega con Docker e integración continua",
        "Observar, volver atrás y defender la entrega",
      ],
    },
  ],
} as const;

export const LESSON = {
  tag: "Cómo es una clase / Unos 10 min",
  title: "El agente dice que ha terminado. ¿Firmas?",
  alt: "En la pantalla hay un cubo que parece terminado.",
  sign: "Firmar",
  look: "Darle la vuelta",
  signed: "Has firmado sin mirar. Al cubo le falta una esquina.",
  looked: "Bien mirado. Al cubo le falta una esquina.",
  rows: [
    "Ves un vídeo corto: los 18 suman 25 minutos.",
    "Practicas en un simulador, como este.",
    "Te llevas lo que has hecho.",
  ],
  note: "Practicas con dos proyectos inventados: una papelería y un panel",
  fig: "Fig. 08 — Según el agente, terminado.",
  figTurned: "Fig. 08 — El mismo cubo, por el otro lado.",
} as const;

export const FIT = {
  tag: "Para quién",
  sides: [
    {
      word: "Sí,",
      rows: [
        "si ya programas algo en JavaScript.",
        "si usas Git y la terminal.",
        "si respondes de lo que entregas.",
      ],
    },
    {
      word: "No,",
      rows: [
        "si quieres aprender a programar desde cero.",
        "si buscas que el agente decida por ti.",
        "si necesitas un título oficial.",
      ],
    },
  ],
} as const;

export const EXAM = {
  tag: "Evaluación y certificado",
  title: "18 casos. Apruebas con 15.",
  rows: [
    "La evaluación se abre al terminar las 18 prácticas.",
    "Si no llegas a 15, repasas y la repites.",
    "El certificado es propio de Qubelia, con tu nombre y tu nota.",
  ],
  note: "La formación es opcional e independiente de los procesos de selección de Qubelia. Puedes presentar tu candidatura sin comprar ni completar el curso.",
  fig: "Fig. 09 — Con 15, la pieza se cierra.",
} as const;

export const ACADEMY_CTA = {
  title: "¿Te avisamos cuando abra?",
  lead: "El curso está en preparación y todavía no tiene fecha. Déjanos tu correo y te escribimos el día que abra.",
} as const;

/** Las de `gap` y `under` cambian con la figura: las ponen sus secciones. */
export const ACADEMY_CAPTIONS: Partial<Record<SceneKey, string>> = {
  gap: TURNS.agent.fig,
  cloud: "Fig. 02 — Una reunión, antes de ordenarla.",
  layers: "Fig. 03 — Tu memoria, la del equipo y el relevo.",
  columns: "Fig. 04 — Dos encargos en el aire. El tercero, revisado.",
  flow: "Fig. 05 — El dato sale. El inventario se queda igual.",
  window: "Fig. 06 — Tu panel, en grande y en pequeño.",
  hero: "Fig. 07 — Se publica, se comprueba y vuelve atrás.",
  cta: "Fig. 10 — La pieza que falta: abrir.",
};
