/**
 * Contenido de la home.
 * Las cifras y condiciones son las que ya publicaba la web (faqs.ts,
 * proof.ts, contact.ts); el titular viene de la idea original de la marca.
 */

export const NBSP = " ";

export const HERO = {
  /* Va dentro del <h1>, en pequeño: mantiene la búsqueda principal en el titular. */
  kicker: ["Software a medida", "Automatización", "Sistemas internos"],
  title: ["Cada pieza,", "en su sitio."],
  lead: "Conectamos procesos, herramientas y personas con software que encaja en tu empresa.",
  cta: "Agendar diagnóstico",
} as const;

export const MANIFESTO =
  "Las empresas crecen más deprisa que sus herramientas. Nosotros construimos las que faltan: sistemas internos, automatizaciones e integraciones hechos a la medida de cómo trabaja tu equipo.";

export const SERVICES = [
  {
    title: "Software a medida",
    text: "Herramientas internas, portales y plataformas para procesos que no caben en un producto estándar.",
    fig: "Tres capas —interfaz, reglas y datos— sobre una sola base.",
    href: "/servicios/software-a-medida",
  },
  {
    title: "Automatización e integraciones",
    text: "ERP, CRM y sistemas propios conectados entre sí. El trabajo repetitivo deja de pasar por las manos del equipo.",
    fig: "El dato entra una vez y llega a todos los sistemas.",
    href: "/servicios/automatizacion-integraciones",
  },
  {
    title: "CRM e intranet a medida",
    text: "Roles, permisos, aprobaciones y trazabilidad ajustados a la forma de trabajar de la empresa.",
    fig: "Cada tarea en su columna; cada persona, con su permiso.",
    href: "/servicios/crm-intranet-a-medida",
  },
  {
    title: "Web a medida",
    text: "La web corporativa como pieza comercial: rápida, bien posicionada y sencilla de mantener.",
    fig: "Rápida, clara y sencilla de mantener.",
    href: "/servicios/web-a-medida",
  },
] as const;

export const CLIENTS = ["Banco Santander", "Unicaja Banco", "Accenture", "Soltel Group", "LF Studio"] as const;

export const WORK = [
  {
    sector: "Banca",
    prefix: "−",
    value: 70,
    suffix: `${NBSP}%`,
    label: "de tiempo de cierre",
    what: "Automatización de reporting, validación y consolidación de datos.",
  },
  {
    sector: "Consultoría",
    prefix: "×",
    value: 3,
    suffix: "",
    label: "en velocidad de entrega",
    what: "Sistema interno para coordinar equipos y estandarizar la entrega técnica.",
  },
  {
    sector: "Agencia",
    prefix: "+",
    value: 220,
    suffix: `${NBSP}%`,
    label: "de tráfico orgánico",
    what: "Web y estructura comercial a medida.",
  },
  {
    sector: "Banca",
    prefix: "",
    value: 100,
    suffix: `${NBSP}%`,
    label: "de auditoría trazada",
    what: "Software interno para centralizar datos y automatizar validaciones en procesos críticos.",
  },
] as const;

export const TERMS = [
  {
    k: "Plazo",
    prefix: "4–",
    value: 8,
    suffix: `${NBSP}semanas`,
    d: "Hasta la primera entrega en producción. Un proyecto completo, de tres a seis meses.",
  },
  {
    k: "Inversión",
    prefix: "Desde ",
    value: 8000,
    suffix: `${NBSP}€`,
    d: `Un primer módulo, entre 8.000 y 20.000${NBSP}€. Proyectos completos, a partir de 20.000${NBSP}€.`,
  },
  {
    k: "Propiedad",
    prefix: "",
    value: 100,
    suffix: `${NBSP}% tuyo`,
    d: "Código, repositorios, datos, accesos y documentación, desde el primer día.",
  },
  {
    k: "Continuidad",
    prefix: "SLA de ",
    value: 4,
    suffix: `${NBSP}horas`,
    d: "Para incidencias críticas en mantenimiento. O formación a tu equipo para llevarlo sin nosotros.",
  },
] as const;

export const METHOD = [
  { title: "Diagnóstico", text: "Proceso, riesgos y puntos de fricción. Qué merece construirse y qué no." },
  { title: "Alcance cerrado", text: "Módulos, integraciones y prioridades antes de escribir una línea." },
  { title: "Entregas quincenales", text: "Cada quince días, una demostración de lo construido." },
  { title: "Producción", text: "Acompañamos el arranque y medimos el uso." },
] as const;

/* Herramientas de Labs que se enseñan en la home (las tres que ya están publicadas). */
export const TOOLS = [
  {
    title: "Calculadora de ROI de automatización",
    text: "Coste actual, horas recuperables y plazo de retorno de automatizar un proceso.",
    href: "/labs/roi-automatizacion",
  },
  {
    title: "Calculadora de coste de software",
    text: "Rango de presupuesto, horas, plazo y equipo según alcance e integraciones.",
    href: "/labs/calculadora-coste-software",
  },
  {
    title: "Análisis de tu negocio",
    text: "Un autodiagnóstico de la operativa digital con un plan de 30 a 90 días.",
    href: "/labs/analisis-gratis",
  },
] as const;

export const CTA = {
  title: "Pongamos la primera pieza en su sitio.",
  lead: `Cuéntanos qué proceso te frena. Una primera conversación de 30${NBSP}minutos, sin coste, y respuesta en 24${NBSP}horas laborables.`,
} as const;
