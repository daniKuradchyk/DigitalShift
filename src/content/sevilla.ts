/**
 * «Software a medida en Sevilla» (/area/sevilla). La Giralda explica el oficio: al alminar no lo
 * derribaron para hacerle un campanario, se lo construyeron encima.
 * Precios y plazos salen de prices.ts.
 *
 * Giralda: Al-Qantara (CSIC, 2017) para 1198; Archivo Histórico Provincial de Sevilla e IAPH
 * (PH Cuadernos) para Hernán Ruiz y 1558-1568. Los 98 y 27 cubos son del dibujo, no de la torre.
 * Ayudas LEADER: Orden de 3-2-2026 (BOJA 29), tipología 2.6, y extracto en el BOJA 76 de 2026.
 * Puesta en marcha de pequeñas empresas: Decreto 114/2024 (BOJA 120 de 2024), abierta hasta el 30-12-2027 o fin del crédito (BDNS 772059).
 */
import type { SceneKey } from "@/components/experience/stage";
import type { FaqItem } from "./faqs";
import { FULL_PROJECT_FROM, euros, priceBetween, weeksRange } from "./prices";

export const SEVILLA_CAPTIONS: Partial<Record<SceneKey, string>> = {
  cta: "Fig. 01 — La pieza que falta.",
};

export const SEVILLA_HERO = {
  title: ["Software", "a medida", "en Sevilla."],
  lead: "Qubelia es una empresa de desarrollo de software a medida con base en Sevilla. Construimos la parte que le falta a tu operativa y la conectamos con lo que ya usas.",
  cta: "Pedir diagnóstico",
  prices: "Ver precios y plazos",
} as const;

export const SEVILLA_STORY = {
  tag: "Cómo trabajamos",
  title: "A la Giralda no la derribaron para hacerle un campanario.",
  text: "Se lo construyeron encima. El alminar es de 1198; el campanario, de Hernán Ruiz, entre 1558 y 1568. Con tus sistemas hacemos lo mismo: el ERP, el Excel o el programa que ya funciona se queda, y encima va lo que falta.",
  note: "98 cubos ya estaban. 27 faltaban.",
} as const;

export const SEVILLA_PRICES = {
  tag: "Precios y plazos",
  title: "Lo que cuesta y lo que tarda.",
  note: "El importe exacto se cierra antes de empezar. Para una primera cifra,",
  link: { label: "la calculadora de coste", href: "/labs/calculadora-coste-software" },
} as const;

export const SEVILLA_APPS = {
  tag: "Aplicaciones",
  title: "Aplicaciones a medida en Sevilla, para el ordenador y para el móvil.",
  text: "Si buscas una app para tu empresa, suele bastar con una aplicación web. Se abre en el navegador del ordenador, la tableta o el móvil, cada persona entra con su usuario y no hay que instalar nada.",
  rows: [
    "Los partes de obra, con las horas y las fotos, desde el móvil.",
    "La entrada de pedidos, sin copiarlos después en el programa de gestión.",
    "Las revisiones de máquinas, con sus fotos, la fecha y el nombre del técnico.",
    "Un portal donde tus clientes consultan su pedido o su expediente sin llamarte.",
  ],
  price: `Un primer módulo cuesta ${priceBetween("software-a-medida")} y la primera entrega llega en ${weeksRange("software-a-medida")}. Un proyecto completo, conectado con otros programas, parte de ${euros(FULL_PROJECT_FROM)}.`,
  also: [
    { label: "automatización de procesos en Sevilla", href: "/servicios/automatizacion-integraciones" },
    { label: "CRM e intranet a medida", href: "/servicios/crm-intranet-a-medida" },
    { label: "diseño y desarrollo web", href: "/servicios/web-a-medida" },
  ],
} as const;

export const SEVILLA_METHOD = {
  tag: "Cómo empieza",
  title: "La primera reunión puede ser en tu empresa.",
  steps: [
    {
      title: "Nos enseñas cómo trabajas",
      text: "Treinta minutos, en tu empresa o por videollamada, y sin coste. Ten a mano el Excel o el programa que usas hoy y cuéntanos quién lo toca y qué pasa cuando falla. Con eso basta.",
    },
    {
      title: "Alcance, plazo y precio",
      text: "Qué se construye, qué se queda como está, cuánto cuesta y cuándo llega. Todo cerrado antes de escribir una línea.",
    },
    { title: "Cada quince días", text: "Una demostración con el programa funcionando. Nos dices qué encaja y qué no." },
    {
      title: "En marcha",
      text: "Acompañamos el arranque con tu equipo. El código, los datos y los accesos son tuyos desde el primer día.",
    },
  ],
} as const;

/** Situaciones, no clientes. Cada cifra es de la fuente que se enlaza al pie de la lista. Mayoristas: CNAE 462-469. */
export const SEVILLA_FIT = {
  tag: "Situaciones en las que encaja",
  title: "Si te suena alguna, hablemos.",
  rows: [
    {
      sector: "Construcción",
      value: 11562,
      suffix: "",
      label: "empresas en la provincia",
      text: "Varias obras abiertas y alguien que persigue por correo certificaciones, partes y papeles de las subcontratas.",
    },
    {
      sector: "Distribución",
      value: 4719,
      suffix: "",
      label: "empresas mayoristas",
      text: "Pedidos que entran por teléfono, correo y WhatsApp, y se copian a mano en el programa de gestión.",
    },
    {
      sector: "Asesorías y despachos",
      value: 6325,
      suffix: "",
      label: "empresas jurídicas y de contabilidad",
      text: "Clientes que preguntan cada día cómo va lo suyo, cuando podrían verlo en un portal.",
    },
    {
      sector: "Aeronáutica",
      value: 71,
      suffix: "\u00a0%",
      label: "de las empresas aeroespaciales andaluzas, en Sevilla",
      text: "La trazabilidad de cada pieza en papel o en Excel, porque el ERP no llega hasta ahí.",
    },
  ],
  sources: [
    {
      label: "IECA, consulta 210: provincia de Sevilla, 1 de enero de 2025, autónomos incluidos",
      href: "https://www.juntadeandalucia.es/institutodeestadisticaycartografia/badea/operaciones/consulta/anual/210?CodOper=b3_131&codConsulta=210",
    },
    {
      label: "Ayuntamiento de Sevilla, datos de 2024",
      href: "https://espacial.sevilla.org/noticias/sevilla-concentra-el-71-de-las-empresas-aeroespaciales-andaluzas/",
    },
  ],
} as const;

export const SEVILLA_NO = {
  tag: "Cuándo no",
  title: "Mejor no nos llames si…",
  rows: [
    "Un programa ya hecho cubre el 90 % de lo que necesitas.",
    "El problema está sin definir y nadie puede dedicarle un rato cada quince días.",
    "Buscas solo la opción más barata.",
  ],
  end: "Te lo diremos en la primera conversación, que no cuesta nada.",
} as const;

export const SEVILLA_FAQS: FaqItem[] = [
  {
    id: "que-hacemos",
    category: "Servicios",
    q: "¿Qué programas y aplicaciones a medida hace Qubelia?",
    a: "Aplicaciones internas, portales de clientes, CRM, intranets, conexiones entre programas y webs de empresa. Por ejemplo, una aplicación para los partes y las certificaciones de tus obras, un portal donde cada cliente ve cómo va lo suyo o una conexión que lleva los pedidos del correo al programa de gestión. Si ya hay un programa que lo resuelve, te lo diremos en la primera conversación.",
    link: { label: "Los cuatro servicios y sus precios", href: "/servicios" },
  },
  {
    id: "precio",
    category: "Inversión",
    q: "¿Cuánto cuesta un programa a medida para una empresa de Sevilla?",
    a: `Un primer módulo de software a medida, como la entrada de pedidos o las órdenes de trabajo, cuesta en Qubelia ${priceBetween("software-a-medida")}. Un proyecto completo, conectado con otros programas, parte de ${euros(FULL_PROJECT_FROM)}. Automatizar un proceso o conectar dos programas cuesta ${priceBetween("automatizacion-integraciones")}. Un CRM (el programa de clientes y ventas) o una intranet, ${priceBetween("crm-intranet-a-medida")}. El importe exacto se cierra antes de empezar.`,
    link: { label: "Qué sube y qué baja el precio", href: "/blog/cuanto-cuesta-software-a-medida" },
  },
  {
    id: "plazo",
    category: "Plazos",
    q: "¿Cuánto se tarda en tener funcionando un software a medida?",
    a: `La primera entrega de un software a medida de Qubelia llega en ${weeksRange("software-a-medida")}, y un proyecto completo dura de tres a seis meses. La de una automatización o una conexión entre dos programas, en ${weeksRange("automatizacion-integraciones")}. La primera fase de un CRM o de una intranet, en ${weeksRange("crm-intranet-a-medida")}. Cada quince días ves una demostración de lo que ya está hecho.`,
  },
  {
    id: "en-persona",
    category: "Trato",
    q: "¿Os reunís en persona con las empresas de Sevilla?",
    a: "Sí. Qubelia tiene su base en Sevilla y la primera reunión puede ser en tu empresa, en la capital o en la provincia, para ver allí cómo trabajas. Esa primera conversación dura 30 minutos y no cuesta nada. También puede ser por videollamada. Durante el proyecto hay una revisión cada quince días y hablas directamente con quien construye el programa.",
  },
  {
    id: "erp-excel",
    category: "Integraciones",
    q: "Ya trabajo con un ERP y con Excel, ¿tengo que cambiarlos?",
    a: "No, lo que funciona se queda. Tu ERP, el programa con el que gestionas la empresa, sigue en su sitio y el software nuevo se conecta con él. Qubelia conecta SAP, Holded, A3, Odoo, HubSpot y Salesforce, entre otros. Si un programa no trae conexión preparada, la construimos. Antes de darte un precio te decimos hasta dónde llega.",
    link: { label: "Qué deja leer y escribir cada programa", href: "/servicios/automatizacion-integraciones#programas" },
  },
  {
    id: "codigo",
    category: "Propiedad",
    q: "Si me hacéis un programa a medida, ¿de quién es el código?",
    a: "El código del programa que te hace Qubelia es de tu empresa desde el primer día. También lo son los datos, los accesos y la documentación. Durante el proyecto entras cuando quieras en el repositorio, que es donde se guarda el código. Si más adelante prefieres seguir con otro proveedor o con tu propio equipo, puedes hacerlo sin depender de Qubelia.",
  },
  {
    id: "si-falla",
    category: "Continuidad",
    q: "¿Qué pasa con mi software si Qubelia deja de atenderme?",
    a: "Tu empresa puede seguir con otro equipo, porque el código, los datos, los accesos y la documentación son suyos desde el primer día. También podemos formar a tu equipo para que lo lleve sin nosotros. Si contratas el mantenimiento, la respuesta a incidencias críticas queda fijada por contrato en 4 horas.",
    link: { label: "Si tu proveedor de software cierra", href: "/blog/que-pasa-si-tu-proveedor-de-software-desaparece" },
  },
  {
    id: "ayudas",
    category: "Ayudas",
    q: "¿Hay ayudas para digitalizar una pyme en Sevilla?",
    a: "Sí. A 26 de diciembre de 2026 hay dos subvenciones abiertas que pueden pagar un programa, las dos de la Junta de Andalucía. LEADER paga el 65 % de la inversión, hasta 200.000 €, en proyectos de 88 municipios de la provincia, como Écija, Utrera, Osuna o La Rinconada, mientras quede dinero en la comarca. Se pide antes de contratar. La de puesta en marcha de pequeñas empresas es para sociedades de cinco años como máximo, sobre todo de industria e informática, también en la capital. Ni Red.es ni la Cámara de Sevilla tienen abierta una ayuda para digitalizar una pyme.",
    link: { label: "Todas las ayudas, con sus plazos", href: "/blog/digitalizacion-pymes-espana-guia-2026" },
  },
  {
    id: "que-preguntar",
    category: "Comparar",
    q: "¿Qué pregunto a una empresa de software antes de contratarla?",
    a: "Cinco cosas, y las mismas a todas: quién escribe el código; a nombre de quién están el repositorio, el dominio y los servidores; qué se paga aparte; qué verás funcionando en las primeras semanas, y qué pasa si lo dejan. Háznoslas también a nosotros.",
    link: { label: "Qué respuesta buscar en cada una", href: "/blog/como-elegir-empresa-desarrollo-software-espana" },
  },
  {
    id: "cuando-no",
    category: "Encaje",
    q: "¿Cuándo no me compensa contratar a Qubelia?",
    a: "Contratar a Qubelia no te compensa si un programa ya hecho cubre el 90 % de lo que necesitas, porque pagarías por construir algo que ya existe. Tampoco si el problema está sin definir, si nadie de tu empresa puede revisar las entregas o si buscas solo la opción más barata. Te lo diremos en la primera conversación.",
  },
];
