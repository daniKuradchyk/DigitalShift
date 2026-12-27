import { FULL_PROJECT_FROM, euros, priceBetween, weeksRange } from "./prices";

export type ServiceSlug =
  | "software-a-medida"
  | "web-a-medida"
  | "automatizacion-integraciones"
  | "crm-intranet-a-medida";

export type ServiceFaq = {
  q: string;
  a: string;
};

export type ServiceProblem = {
  title: string;
  description: string;
};

export type ServiceScenario = {
  title: string;
  description: string;
  note: string;
};

export type ServiceStep = {
  step: string;
  title: string;
  description: string;
};

type ServiceSummary = {
  slug: ServiceSlug;
  href: `/servicios/${ServiceSlug}`;
  shortTitle: string;
  title: string;
  intent: string;
  cardSummary: string;
  metaTitle: string;
  metaDescription: string;
  problems: ServiceProblem[];
  deliverables: string[];
  scenarios: ServiceScenario[];
  process: ServiceStep[];
  faqs: ServiceFaq[];
  relatedServices: ServiceSlug[];
  relatedPosts: string[];
  relatedLabs: string[];
  caseStudyIds: string[];
};

export const serviceOrder: ServiceSlug[] = [
  "software-a-medida",
  "web-a-medida",
  "automatizacion-integraciones",
  "crm-intranet-a-medida",
];

export const services: Record<ServiceSlug, ServiceSummary> = {
  "software-a-medida": {
    slug: "software-a-medida",
    href: "/servicios/software-a-medida",
    shortTitle: "Software a medida",
    title: "Software a medida para procesos y operativa real",
    intent: "Herramientas internas, portales y plataformas que no caben en un programa ya hecho.",
    cardSummary:
      "Herramientas internas, portales y plataformas para procesos que no caben en un programa ya hecho. Construimos lo que falta y lo conectamos con lo que ya usas.",
    metaTitle: "Desarrollo de software a medida para empresas | Qubelia",
    metaDescription:
      "Software a medida para empresas: herramientas internas, portales y plataformas conectadas con tus programas. Precio, plazo y cuándo no te conviene.",
    problems: [
      {
        title: "El proceso vive fuera del programa",
        description: "Depende de hojas de cálculo, de correos y de las personas que se lo saben de memoria.",
      },
      {
        title: "El equipo se adapta al programa",
        description: "Cada día hay pasos de más para que el trabajo quepa en la pantalla. Los errores se repiten.",
      },
      {
        title: "Crecer obliga a sumar tareas a mano",
        description: "Cada cliente nuevo trae más copias, más correos y más revisiones. El proceso no aguanta más volumen.",
      },
      {
        title: "Nadie sabe en qué estado está cada cosa",
        description: "Para saber cómo va un pedido, una incidencia o una cuenta hay que preguntar a alguien.",
      },
    ],
    deliverables: [
      "El estudio del proceso, por escrito.",
      "El diseño de los pasos, los roles, los permisos y las reglas.",
      "La aplicación, conectada con los programas que ya usas.",
      "Paneles, avisos y el historial de quién hizo qué.",
      "La puesta en marcha y la documentación.",
    ],
    scenarios: [
      {
        title: "Herramienta interna",
        description: "Un proceso que hoy va a mano pasa a una aplicación con estados, validaciones, historial e informes.",
        note: "Para operaciones, administración, logística o gestión de documentos.",
      },
      {
        title: "Portal de cliente",
        description: "Tus clientes entran en su espacio y ven sus documentos, sus tareas y el estado de lo suyo.",
        note: "Para servicios en los que el cliente llama a menudo para preguntar cómo va lo suyo.",
      },
      {
        title: "Plataforma operativa",
        description: "Varios departamentos trabajan en un solo sistema, con los mismos datos.",
        note: "Para empresas con una operativa estable, repartida hoy entre varios programas.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Primera conversación",
        description: "Treinta minutos, sin coste. Nos enseñas el proceso y te decimos si merece construirse.",
      },
      {
        step: "02",
        title: "Estudio y alcance",
        description:
          "Si seguimos adelante, estudiamos el proceso a fondo. El alcance, el plazo y el precio se cierran antes de construir.",
      },
      {
        step: "03",
        title: "Construcción",
        description: "Entregamos por partes que ya se pueden usar. Cada quince días ves una demostración.",
      },
      {
        step: "04",
        title: "Puesta en marcha",
        description: "Acompañamos el arranque con tu equipo. Las mejoras se deciden viendo cómo se usa.",
      },
    ],
    faqs: [
      {
        q: "¿Cuánto cuesta un software a medida y cuánto tarda?",
        a: `Un primer módulo cuesta ${priceBetween("software-a-medida")} y llega en ${weeksRange("software-a-medida")}. Un proyecto completo, conectado con tu ERP o tu CRM, parte de ${euros(FULL_PROJECT_FROM)} y dura de tres a seis meses. El importe exacto se cierra antes de empezar.`,
      },
      {
        q: "¿Cuándo merece la pena desarrollar software a medida?",
        a: "Merece la pena cuando un proceso importante no cabe en ningún programa ya hecho, o cuando adaptarlo cuesta más que construirlo. Se nota en las hojas de cálculo paralelas, en los datos duplicados y en el trabajo a mano que rodea al programa.",
      },
      {
        q: "¿Cuándo no merece la pena?",
        a: "No merece la pena si un programa ya hecho cubre el 90 % de lo que necesitas. Tampoco si el problema está sin definir o si nadie de tu empresa puede revisar las entregas. Te lo diremos en la primera conversación.",
      },
      {
        q: "¿El código será mío?",
        a: "Sí, desde el primer día. También los datos, los accesos y la documentación. Si más adelante prefieres seguir con otro equipo, puedes hacerlo sin depender de nosotros.",
      },
    ],
    relatedServices: ["automatizacion-integraciones", "crm-intranet-a-medida", "web-a-medida"],
    relatedPosts: [
      "cuanto-cuesta-software-a-medida",
      "que-pasa-si-tu-proveedor-de-software-desaparece",
      "software-medida-vs-saas-guia-pymes",
      "como-elegir-empresa-desarrollo-software-espana",
      "seguridad-zero-trust-desarrollo-software-medida",
      "digitalizacion-pymes-espana-guia-2026",
    ],
    relatedLabs: ["calculadora-coste-software", "analisis-gratis"],
    caseStudyIds: [],
  },
  "web-a-medida": {
    slug: "web-a-medida",
    href: "/servicios/web-a-medida",
    shortTitle: "Web a medida",
    title: "Web a medida para captar clientes y explicar lo que haces",
    intent: "Una web de empresa rápida, clara y preparada para los buscadores.",
    cardSummary:
      "Una web rápida que explica bien lo que haces y se puede ampliar sin rehacerla. Preparada para los buscadores desde el primer día.",
    metaTitle: "Diseño y desarrollo web a medida en Sevilla | Qubelia",
    metaDescription:
      "Webs a medida para empresas de Sevilla y de toda España: estructura, velocidad y SEO técnico. Precio, plazo y cuándo te basta con una plantilla.",
    problems: [
      {
        title: "No se entiende qué hace la empresa",
        description: "Las frases valdrían para cualquiera y los servicios se confunden. Quien llega no sabe si puedes ayudarle.",
      },
      {
        title: "Google no sabe qué página enseñar",
        description: "Todo está en una sola página, o varias hablan de lo mismo. Ninguna responde bien a una búsqueda concreta.",
      },
      {
        title: "Cada cambio cuesta más de la cuenta",
        description: "La plantilla no contemplaba lo que hoy necesitas. Añadir una página o una conexión acaba en un apaño.",
      },
      {
        title: "Nadie sabe de dónde llegan los contactos",
        description: "No se mide qué página trae clientes ni en qué punto se marchan los demás.",
      },
    ],
    deliverables: [
      "La estructura de páginas y lo que cuenta cada una.",
      "El diseño, hecho para tu marca.",
      "La web programada, rápida y con el SEO técnico resuelto.",
      "Los formularios, la medición y las conexiones acordadas.",
      "Una base a la que se le pueden añadir páginas, blog y recursos.",
    ],
    scenarios: [
      {
        title: "Web de empresa",
        description: "Ordenamos los servicios, el mensaje y la navegación. Quien entra entiende qué haces y para quién.",
        note: "Para empresas a las que la web actual se les ha quedado pequeña.",
      },
      {
        title: "Web para captar contactos",
        description: "Cada servicio tiene su página, y cada página lleva a pedir una reunión o un presupuesto.",
        note: "Para ventas que se cierran hablando, con varios pasos de por medio.",
      },
      {
        title: "Web con blog y recursos",
        description: "Una base a la que se añaden servicios, artículos y guías sin rehacer la web.",
        note: "Para empresas que van a publicar contenido con regularidad.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Primera conversación",
        description: "Treinta minutos, sin coste. Miramos la web que tienes y te decimos qué se arregla y qué habría que rehacer.",
      },
      {
        step: "02",
        title: "Estructura y mensaje",
        description:
          "Si seguimos adelante, decidimos qué páginas hacen falta y qué dice cada una. El alcance, el plazo y el precio se cierran antes de construir.",
      },
      {
        step: "03",
        title: "Diseño y desarrollo",
        description: "Diseñamos y programamos por partes. Cada quince días ves una demostración.",
      },
      {
        step: "04",
        title: "Publicación",
        description: "Comprobamos la velocidad, los formularios y la medición antes de publicarla.",
      },
    ],
    faqs: [
      {
        q: "¿Cuánto cuesta una web a medida y cuánto tarda?",
        a: `Una web a medida cuesta ${priceBetween("web-a-medida")} y la primera entrega llega en ${weeksRange("web-a-medida")}. El precio depende de las páginas que haya que diseñar y de los programas que haya que conectar. El importe exacto se cierra antes de empezar.`,
      },
      {
        q: "¿Me basta con una plantilla?",
        a: "Sí, si solo necesitas contar quién eres, qué haces y cómo contactar. No, si la web tiene que conectarse con otros programas, crecer cada pocos meses o hacer algo que la plantilla no contempla.",
      },
      {
        q: "¿Incluye SEO?",
        a: "Sí, incluye el SEO técnico: estructura de páginas, títulos, enlaces internos, datos estructurados y velocidad. Es la base para que Google entienda la web. El puesto que consigas depende también de tus contenidos y de tu competencia.",
      },
      {
        q: "¿La web será mía?",
        a: "Sí. El código, los datos, los accesos y la documentación son tuyos desde el primer día. Otro programador puede seguir con ella cuando quieras.",
      },
    ],
    relatedServices: ["software-a-medida", "automatizacion-integraciones", "crm-intranet-a-medida"],
    relatedPosts: ["desarrollo-web-a-medida-vs-wordpress-cuando-dar-el-salto", "digitalizacion-pymes-espana-guia-2026"],
    relatedLabs: ["analisis-gratis", "calculadora-coste-software"],
    caseStudyIds: [],
  },
  "automatizacion-integraciones": {
    slug: "automatizacion-integraciones",
    href: "/servicios/automatizacion-integraciones",
    shortTitle: "Automatización e integraciones",
    title: "Integraciones y automatización: conectar los programas que ya usas",
    intent: "Conectamos los programas que ya usas y quitamos el trabajo repetido.",
    cardSummary:
      "Conectamos los programas que ya usas y construimos la pieza que falta. El mismo dato deja de copiarse a mano.",
    metaTitle: "Automatización de procesos en Sevilla: ERP y CRM | Qubelia",
    metaDescription:
      "Automatización de procesos e integración de ERP y CRM para empresas de Sevilla y de toda España. Precio, plazo y cuándo te basta con Make.",
    problems: [
      {
        title: "El mismo dato se escribe varias veces",
        description: "El equipo lo copia entre el CRM, el ERP, el correo y las hojas de cálculo. En cada copia se puede colar un error.",
      },
      {
        title: "Las automatizaciones se rompen al primer cambio",
        description: "Funcionan hasta que cambia un campo. Entonces nadie recuerda cómo estaban montadas.",
      },
      {
        title: "Cada departamento tiene su versión",
        description: "Ventas, operaciones y administración trabajan con datos distintos del mismo cliente.",
      },
      {
        title: "Los fallos se descubren tarde",
        description: "Si algo se rompe, no avisa nadie. El equipo se entera por las consecuencias.",
      },
    ],
    deliverables: [
      "El mapa de datos: qué viaja, en qué dirección y qué programa manda.",
      "Las conexiones, funcionando con tus programas.",
      "Los reintentos y los avisos para cuando algo falle.",
      "El registro de lo que se ha enviado y de lo que no ha llegado.",
      "La documentación para mantenerlo.",
    ],
    scenarios: [
      {
        title: "ERP y CRM con los mismos datos",
        description: "Clientes, pedidos, presupuestos y estados pasan de un programa a otro con reglas claras.",
        note: "Para empresas en las que ventas y operaciones trabajan con los mismos clientes.",
      },
      {
        title: "Tareas internas que se hacen solas",
        description: "Solicitudes, aprobaciones, avisos y documentos salen sin que nadie revise una bandeja de correo.",
        note: "Para equipos pequeños con mucha repetición.",
      },
      {
        title: "Informes que ya no se montan a mano",
        description: "Reunimos los datos de varios programas en un panel, con avisos cuando algo no cuadra.",
        note: "Para empresas que hoy preparan el informe en una hoja de cálculo.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Primera conversación",
        description: "Treinta minutos, sin coste. Nos dices qué programas usas y qué dato se copia a mano.",
      },
      {
        step: "02",
        title: "Mapa de datos",
        description:
          "Si seguimos adelante, estudiamos las API, qué viaja y qué programa manda. El alcance, el plazo y el precio se cierran antes de construir.",
      },
      {
        step: "03",
        title: "Construcción y pruebas",
        description: "Montamos las conexiones y probamos también los casos raros. Cada quince días ves una demostración.",
      },
      {
        step: "04",
        title: "En marcha",
        description: "Cada envío queda registrado y los fallos avisan. Revisamos contigo los primeros errores.",
      },
    ],
    faqs: [
      {
        q: "¿Tengo que cambiar de programa para conectarlo con los demás?",
        a: "No. Tu programa de gestión se queda, y lo conectamos con los demás por su API o por su base de datos. Si no trae conexión preparada, la construimos. Antes te decimos hasta dónde llega.",
      },
      {
        q: "¿Cuánto cuesta conectar un ERP con un CRM?",
        a: `Conectar dos programas cuesta ${priceBetween("automatizacion-integraciones")}, y la primera entrega llega en ${weeksRange("automatizacion-integraciones")}. Depende de cuántos datos viajen, de si van en los dos sentidos y de lo que permita la API de cada programa. El importe exacto se cierra antes de empezar.`,
      },
      {
        q: "¿Trabajáis con Make o n8n?",
        a: "Sí, cuando bastan. Conectan programas sin programar y resuelven bien los flujos sencillos. Si hay muchas reglas, muchos datos o un fallo sale caro, lo programamos.",
      },
      {
        q: "¿Avisa alguien si una conexión falla?",
        a: "Sí, avisa el propio sistema. Cada envío queda registrado, se reintenta y, si sigue fallando, llega un aviso a la persona que tú digas.",
      },
      {
        q: "¿La IA es parte obligatoria del servicio?",
        a: "No. La usamos cuando ahorra horas, por ejemplo para clasificar correos o sacar datos de facturas. Si una regla lo resuelve, usamos la regla.",
      },
    ],
    relatedServices: ["software-a-medida", "crm-intranet-a-medida", "web-a-medida"],
    relatedPosts: [
      "integraciones-erp-crm-pymes",
      "factura-electronica-verifactu-fechas",
      "agentes-ia-pymes-guia-automatizacion-2026",
      "roi-automatizacion-procesos-b2b-guia-completa",
      "digitalizacion-pymes-espana-guia-2026",
    ],
    relatedLabs: ["roi-automatizacion", "analisis-gratis"],
    caseStudyIds: [],
  },
  "crm-intranet-a-medida": {
    slug: "crm-intranet-a-medida",
    href: "/servicios/crm-intranet-a-medida",
    shortTitle: "CRM / intranet a medida",
    title: "CRM, intranet y sistemas internos a medida",
    intent: "Un sistema interno propio, con tus fases, tus permisos y tus reglas.",
    cardSummary:
      "CRM, intranet o extranet propios para cuando el programa actual te obliga a trabajar por fuera. Con roles, permisos y trazabilidad.",
    metaTitle: "CRM e intranet a medida en Sevilla y toda España | Qubelia",
    metaDescription:
      "CRM e intranet a medida para empresas de Sevilla y de toda España: fases, permisos y paneles propios. Precio, plazo y cuándo te basta con uno ya hecho.",
    problems: [
      {
        title: "El equipo trabaja fuera del CRM",
        description: "Hay notas, excepciones y hojas de cálculo aparte, porque el programa no llega.",
      },
      {
        title: "Nadie puede reconstruir un expediente",
        description: "Cuesta saber quién hizo qué, en qué estado está y qué falta para cerrarlo.",
      },
      {
        title: "Los permisos no se ajustan a la empresa",
        description: "Unos ven demasiado y otros demasiado poco. Al final se arregla a mano.",
      },
      {
        title: "Cada cambio choca con los límites del programa",
        description: "Un proceso nuevo o un panel distinto acaban en un apaño.",
      },
    ],
    deliverables: [
      "El modelo de tu operativa: fichas, estados, roles y permisos.",
      "El CRM, la intranet o la extranet, con los módulos acordados.",
      "Los paneles, los avisos y las vistas de cada rol.",
      "Las conexiones con los programas que ya usas, cuando hagan falta.",
      "La puesta en marcha, con los datos antiguos ya pasados y una formación corta por rol, y la documentación.",
    ],
    scenarios: [
      {
        title: "CRM para una venta larga",
        description: "Fases, validaciones, documentos y aprobaciones que un CRM ya hecho no cubre bien.",
        note: "Para venta consultiva, licitaciones y procesos en los que intervienen varias personas.",
      },
      {
        title: "Intranet para la operativa",
        description: "Expedientes, tareas, estados y documentos en un solo sitio, con su historial.",
        note: "Para procesos que pasan por varios departamentos con reglas distintas.",
      },
      {
        title: "Ventas y operaciones en un sistema",
        description: "Lo que se vende y lo que se entrega comparten datos. Los informes salen de ahí.",
        note: "Para empresas que hoy llevan el CRM por un lado y la entrega por otro.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Primera conversación",
        description: "Treinta minutos, sin coste. Nos enseñas cómo trabajas y vemos si te basta con un CRM ya hecho.",
      },
      {
        step: "02",
        title: "Modelo de la operativa",
        description:
          "Si seguimos adelante, definimos fichas, estados y permisos con quien los usa. El alcance, el plazo y el precio se cierran antes de construir.",
      },
      {
        step: "03",
        title: "Construcción por fases",
        description: "Empezamos por el núcleo del proceso. Cada quince días ves una demostración y tu equipo lo prueba.",
      },
      {
        step: "04",
        title: "Puesta en marcha",
        description: "Pasamos los datos antiguos y acompañamos el arranque. Después se añaden módulos.",
      },
    ],
    faqs: [
      {
        q: "¿Cuánto cuesta un CRM a medida y cuánto tarda?",
        a: `Un CRM o una intranet a medida cuesta ${priceBetween("crm-intranet-a-medida")}, por fases. La primera llega en ${weeksRange("crm-intranet-a-medida")}. El importe exacto se cierra antes de empezar.`,
      },
      {
        q: "¿Sustituye a un CRM como HubSpot o Pipedrive?",
        a: "Sí, si el que tienes te obliga a trabajar por fuera. No, si bien configurado te basta. También se puede construir solo la parte que falta y conectarla con el CRM que ya usas.",
      },
      {
        q: "¿Se puede empezar por una fase pequeña?",
        a: "Sí. Lo normal es empezar por el núcleo del proceso y añadir después módulos, paneles o automatizaciones.",
      },
      {
        q: "¿Puede cada persona ver solo lo suyo?",
        a: "Sí. Los permisos se definen por rol, por tipo de ficha y por estado. Cada cambio queda registrado, con quién lo hizo y cuándo.",
      },
    ],
    relatedServices: ["software-a-medida", "automatizacion-integraciones", "web-a-medida"],
    relatedPosts: ["crm-a-medida-vs-hubspot-salesforce-pymes", "ecosistemas-software-conectados-erp-crm-pymes"],
    relatedLabs: ["calculadora-coste-software", "roi-automatizacion"],
    caseStudyIds: [],
  },
};

export const serviceHubFaqs: ServiceFaq[] = [
  {
    q: "¿Qubelia encaja para cualquier proyecto tecnológico?",
    a: "No. Encajamos cuando hay un problema concreto en la operativa, en las ventas o en los sistemas. Si no es tu caso, te lo diremos en la primera conversación.",
  },
  {
    q: "¿Trabajáis solo con empresas de Sevilla?",
    a: "No. Estamos en Sevilla y atendemos a empresas de toda España, en remoto y con visitas cuando el proyecto lo pide.",
  },
  {
    q: "¿Me ayudáis a definir lo que necesito?",
    a: "Sí. Antes de programar estudiamos el proceso contigo y cerramos el alcance, el plazo y el precio. No empezamos a construir sin entender el problema.",
  },
  {
    q: "¿Usáis IA en todos los proyectos?",
    a: "No. Con IA cuando aporta, sin IA cuando no.",
  },
];

export const serviceHubFit = {
  yes: [
    "Tienes un proceso que ya da problemas: datos copiados, esperas o errores.",
    "Ningún programa ya hecho lo cubre bien.",
    "Quieres un sistema que sea tuyo y que se pueda mantener.",
    "Alguien de tu empresa puede revisar las entregas cada quince días.",
  ],
  no: [
    "Un programa ya hecho cubre el 90 % de lo que necesitas.",
    "El problema está sin definir.",
    "Buscas solo un cambio de imagen.",
    "Buscas solo la opción más barata.",
  ],
};

export const serviceHubMethod: ServiceStep[] = [
  {
    step: "01",
    title: "Primera conversación",
    description: "Treinta minutos, sin coste. Nos cuentas el problema y te decimos qué servicio encaja, si encaja alguno.",
  },
  {
    step: "02",
    title: "Estudio del proceso",
    description:
      "Si seguimos adelante, estudiamos cómo trabajas y qué merece hacerse a medida. De ahí salen el alcance, el plazo y el precio.",
  },
  {
    step: "03",
    title: "Construcción",
    description: "Entregamos por partes que ya se pueden usar. Cada quince días ves una demostración y dices qué encaja y qué no.",
  },
  {
    step: "04",
    title: "En marcha",
    description:
      "Acompañamos el arranque con tu equipo. El código, los datos, los accesos y la documentación son tuyos desde el primer día.",
  },
];

export function getService(slug: ServiceSlug) {
  return services[slug];
}

export function getServices() {
  return serviceOrder.map((slug) => services[slug]);
}
