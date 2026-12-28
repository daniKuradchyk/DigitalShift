import { CONTACT } from "@/config/contact";
import { PRICES, thousands } from "@/content/prices";
import { serviceOrder, services, type ServiceSlug } from "@/content/services";
import { BASE_URL, SITE_NAME, SITE_TAGLINE } from "./seo";

/**
 * Identificadores estables: la empresa, la web y cada servicio son una sola entidad cada uno, y las demás
 * páginas las citan por su `@id` en vez de volver a describirlas.
 */
export const ORGANIZATION_ID = `${BASE_URL}/#organization`;
export const WEBSITE_ID = `${BASE_URL}/#website`;
const serviceId = (url: string) => `${url}#service`;

/** Formato E.164 sin espacios ni guiones: el que recomienda Google y el que casa con GBP. */
export const TELEPHONE_E164 = CONTACT.phone.replace(/[^\d+]/g, "");

const LOGO_URL = `${BASE_URL}/brand/logo-qubelia-512.png`;

function priceJsonLd(slug: ServiceSlug) {
  return {
    "@type": "Offer",
    // Qué cubre el importe: sin esto, el máximo de un primer módulo parecería el de cualquier proyecto.
    name: PRICES[slug].scope,
    priceSpecification: {
      "@type": "PriceSpecification",
      priceCurrency: "EUR",
      minPrice: PRICES[slug].from,
      maxPrice: PRICES[slug].to,
    },
  };
}

/** La empresa. Va una sola vez, en el layout. */
export function organizationJsonLd() {
  const prices = Object.values(PRICES);
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    "@id": ORGANIZATION_ID,
    name: SITE_NAME,
    url: BASE_URL,
    description: "Empresa de software a medida con base en Sevilla, para empresas de toda España.",
    logo: { "@type": "ImageObject", url: LOGO_URL },
    image: LOGO_URL,
    telephone: TELEPHONE_E164,
    email: CONTACT.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: CONTACT.city,
      addressRegion: "Andalucía",
      addressCountry: CONTACT.country,
    },
    areaServed: [
      { "@type": "City", name: "Sevilla" },
      { "@type": "Country", name: "España" },
    ],
    priceRange: `${thousands(Math.min(...prices.map((p) => p.from)))}–${thousands(Math.max(...prices.map((p) => p.to)))} €`,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: TELEPHONE_E164,
      email: CONTACT.email,
      contactType: "sales",
      areaServed: "ES",
      availableLanguage: "Spanish",
    },
    sameAs: [CONTACT.linkedin, CONTACT.instagram],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Servicios de Qubelia",
      itemListElement: serviceOrder.map((slug) => ({
        ...priceJsonLd(slug),
        itemOffered: {
          "@type": "Service",
          "@id": serviceId(`${BASE_URL}${services[slug].href}`),
          name: services[slug].shortTitle,
        },
      })),
    },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    // Sólo la marca: es el valor que Google usa como sitename en la SERP.
    name: SITE_NAME,
    description: SITE_TAGLINE,
    url: BASE_URL,
    publisher: { "@id": ORGANIZATION_ID },
    inLanguage: "es",
  };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
  } as const;
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  } as const;
}

export function serviceJsonLd({
  name,
  description,
  url,
  slug,
  areas = ["España"],
}: {
  name: string;
  description: string;
  url: string;
  /** El servicio del que habla la página: pone su precio publicado. */
  slug?: ServiceSlug;
  /** Dónde se presta: ciudades y, para todo el país, «España». */
  areas?: readonly ("Sevilla" | "España")[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": serviceId(url),
    name,
    description,
    url,
    areaServed: areas.map((name) => ({ "@type": name === "España" ? "Country" : "City", name })),
    provider: { "@id": ORGANIZATION_ID },
    ...(slug ? { offers: priceJsonLd(slug) } : {}),
  };
}

export function softwareAppJsonLd(tools: { title: string; desc: string; href: string }[]) {
  return tools.map((tool) => ({
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    // @id estable: la misma herramienta declarada desde /labs y desde su propia
    // página es una sola entidad, no dos.
    "@id": `${BASE_URL}${tool.href}#app`,
    name: tool.title,
    description: tool.desc,
    url: `${BASE_URL}${tool.href}`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "EUR",
    },
    provider: { "@id": ORGANIZATION_ID },
  }));
}
