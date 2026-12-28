import { getServices } from "@/content/services";
import { posts } from "@/lib/posts";

export type SearchResult = {
  title: string;
  href: string;
  excerpt: string;
  type: "Servicio" | "Blog" | "Herramienta" | "Página";
};

type IndexEntry = SearchResult & {
  /** Texto completo normalizado sobre el que se busca. */
  haystack: string;
};

/** Normaliza para búsqueda insensible a mayúsculas y tildes. */
function normalize(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

function truncate(text: string, max = 180) {
  if (text.length <= max) return text;
  return `${text.slice(0, max).replace(/\s+\S*$/, "")}…`;
}

/** Palabras que salen en casi cualquier texto: buscarlas devolvía la web entera. */
const STOPWORDS = new Set(
  "al como con cual cuando cuanto de del donde el en es hay la las lo los mas mi mis para por que se sin sobre su sus tu tus un una unas uno unos".split(" ")
);

/** Con dos letras («IA», «A3») solo vale la palabra entera: dentro de otras sale en todas partes. */
function has(text: string, token: string) {
  return token.length > 2 || /[^a-z0-9]/.test(token)
    ? text.includes(token)
    : text.split(/[^a-z0-9]+/).includes(token);
}

let index: IndexEntry[] | null = null;

function buildIndex(): IndexEntry[] {
  const entries: IndexEntry[] = [];

  for (const service of getServices()) {
    entries.push({
      title: service.title,
      href: service.href,
      excerpt: truncate(service.cardSummary),
      type: "Servicio",
      haystack: normalize(
        [service.title, service.shortTitle, service.intent, service.cardSummary, service.metaDescription, ...service.deliverables].join(" ")
      ),
    });
  }

  for (const post of posts) {
    const body = post.sections.flatMap((s) => [s.title, ...s.body]).join(" ");
    entries.push({
      title: post.title,
      href: `/blog/${post.slug}`,
      excerpt: truncate(post.description),
      type: "Blog",
      haystack: normalize([post.title, post.description, post.tags.join(" "), body].join(" ")),
    });
  }

  const tools: Array<Omit<IndexEntry, "haystack"> & { keywords: string }> = [
    {
      title: "Calculadora de ROI de automatización de procesos",
      href: "/labs/roi-automatizacion",
      excerpt: "Calcula cuántas horas y euros puede ahorrar tu empresa automatizando tareas repetitivas.",
      type: "Herramienta",
      keywords: "roi retorno inversion automatizacion horas ahorro calculadora gratis",
    },
    {
      title: "Calculadora de coste de software a medida",
      href: "/labs/calculadora-coste-software",
      excerpt: "Estima el rango de inversión de tu proyecto de software a medida según alcance e integraciones.",
      type: "Herramienta",
      keywords: "coste precio presupuesto software a medida calculadora cuanto cuesta desarrollo",
    },
    {
      title: "Análisis gratuito de tu negocio",
      href: "/labs/analisis-gratis",
      excerpt: "Un autodiagnóstico de tu operativa digital, con un plan de 90 días.",
      type: "Herramienta",
      keywords: "analisis auditoria gratis diagnostico operativa digital informe",
    },
    {
      title: "Calculadora de IRPF para autónomos y asalariados",
      href: "/herramientas/calculadora-irpf",
      excerpt: "Estima tu IRPF de 2024, 2025 y 2026 con nómina, como autónomo o con las dos cosas.",
      type: "Herramienta",
      keywords: "irpf autonomos impuestos cuota estimacion directa modulos hacienda renta declaracion sueldo pluriactividad",
    },
    {
      title: "Proyectos",
      href: "/casos",
      excerpt: "Qué problema había y qué se construyó en cada uno.",
      type: "Página",
      keywords: "casos exito trabajos clientes referencias",
    },
    {
      title: "Servicios de Qubelia",
      href: "/servicios",
      excerpt: "Software a medida, web a medida, automatización e integraciones, y CRM o intranet a medida.",
      type: "Página",
      keywords: "servicios catalogo software web automatizacion crm intranet",
    },
    {
      title: "Qué es Qubelia",
      href: "/sobre-qubelia",
      excerpt: "Qué hace, cuánto cuesta, qué firma siempre y qué proyectos no acepta.",
      type: "Página",
      keywords: "sobre nosotros quienes somos empresa sevilla contacto telefono",
    },
    {
      title: "Academia: curso de agentes de IA",
      href: "/academia",
      excerpt: "Curso online en preparación para quien ya programa: 6 módulos y 18 clases para trabajar con agentes de IA.",
      type: "Página",
      keywords: "academia curso cursos formacion temario agentes ia codex claude code mcp skills certificado",
    },
    {
      title: "Trabaja con nosotros",
      href: "/trabaja-con-nosotros",
      excerpt: "Candidatura abierta: cómo se trabaja y cómo presentarte.",
      type: "Página",
      keywords:
        "empleo ofertas de empleo oferta de empleo bolsa de empleo ofertas de trabajo oferta de trabajo trabajar en qubelia candidatura curriculum cv vacantes equipo unirte",
    },
    {
      title: "Software a medida en Sevilla",
      href: "/area/sevilla",
      excerpt: "La primera reunión puede ser en tu empresa. Precios, plazos y datos de la provincia.",
      type: "Página",
      keywords:
        "sevilla provincia app apps aplicaciones programas a medida construccion obras distribucion logistica asesorias despachos aeronautica agroindustria ingenieria presencial movil clientes partes portal pedidos excel trazabilidad erp",
    },
    {
      title: "Dónde trabajamos: software a medida en toda España",
      href: "/area",
      excerpt: "Desde Sevilla, para empresas de toda España: en persona, por videollamada o en remoto con visitas.",
      type: "Página",
      keywords:
        "zona zonas ciudad cobertura andalucia madrid barcelona valencia malaga bilbao bizkaia vizcaya zaragoza murcia alicante cordoba granada cadiz huelva jaen almeria remoto presencial visitas trabajais estais ubicacion",
    },
  ];
  for (const tool of tools) {
    const { keywords, ...rest } = tool;
    entries.push({ ...rest, haystack: normalize([rest.title, rest.excerpt, keywords].join(" ")) });
  }

  return entries;
}

export function searchSite(query: string): SearchResult[] {
  const q = normalize(query.trim());
  if (q.length < 2) return [];

  index ??= buildIndex();
  const words = q.split(/[\s¿?¡!«»"'(),;:]+/).filter((t) => t.length >= 2);
  const meaningful = words.filter((t) => !STOPWORDS.has(t));
  const tokens = meaningful.length > 0 ? meaningful : words;
  if (tokens.length === 0) return [];

  const scored = index
    .map((entry) => {
      const titleNorm = normalize(entry.title);
      let score = 0;
      for (const token of tokens) {
        if (has(titleNorm, token)) score += 3;
        else if (has(entry.haystack, token)) score += 1;
      }
      // Frase completa en el título o el cuerpo pesa más.
      if (words.length > 1) {
        if (titleNorm.includes(q)) score += 4;
        else if (entry.haystack.includes(q)) score += 2;
      }
      return { entry, score };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.map(({ entry }) => ({
    title: entry.title,
    href: entry.href,
    excerpt: entry.excerpt,
    type: entry.type,
  }));
}
