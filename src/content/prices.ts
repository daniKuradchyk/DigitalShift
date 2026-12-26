import type { ServiceSlug } from "./services";

/**
 * Precios y plazos publicados. Única copia: la leen la portada, los servicios, la página de Sevilla,
 * las preguntas frecuentes y los datos estructurados.
 */
type Price = {
  /** Qué se contrata por ese importe. */
  scope: string;
  from: number;
  to: number;
  /** Semanas hasta la primera entrega: mínimo y máximo. */
  weeks: readonly [number, number];
};

export const PRICES = {
  "software-a-medida": { scope: "Un primer módulo en producción", from: 8000, to: 20000, weeks: [4, 8] },
  "web-a-medida": { scope: "La web completa", from: 8000, to: 25000, weeks: [4, 6] },
  "automatizacion-integraciones": { scope: "Un proceso automatizado o dos sistemas conectados", from: 5000, to: 25000, weeks: [2, 4] },
  "crm-intranet-a-medida": { scope: "CRM o intranet, por fases", from: 30000, to: 120000, weeks: [8, 14] },
} as const satisfies Record<ServiceSlug, Price>;

/** Desde cuánto parte un proyecto completo, conectado con otros programas. */
export const FULL_PROJECT_FROM = 20000;

const NBSP = "\u00a0";
/** «8.000» */
export const thousands = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, ".");

/** «8.000 €» */
export const euros = (n: number) => `${thousands(n)}${NBSP}€`;
/** «8.000–20.000 €» */
export const priceRange = (slug: ServiceSlug) => `${thousands(PRICES[slug].from)}–${euros(PRICES[slug].to)}`;
/** «entre 8.000 y 20.000 €» */
export const priceBetween = (slug: ServiceSlug) => `entre ${thousands(PRICES[slug].from)} y ${euros(PRICES[slug].to)}`;
/** «4–8 semanas» */
export const weeksRange = (slug: ServiceSlug) => `${PRICES[slug].weeks.join("–")} semanas`;
