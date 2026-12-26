import type { MetadataRoute } from "next";
import { AREAS } from "@/lib/locations";
import { postsMeta } from "@/lib/posts";
import { canonical } from "@/lib/seo";

/** Último cambio de contenido de cada página. Se toca solo cuando cambia lo que se lee: si no, Google deja de fiarse. */
const PAGES: Record<string, string> = {
  "/": "2026-12-26",
  "/servicios": "2026-12-26",
  "/servicios/software-a-medida": "2026-12-26",
  "/servicios/automatizacion-integraciones": "2026-12-26",
  "/servicios/crm-intranet-a-medida": "2026-12-26",
  "/servicios/web-a-medida": "2026-12-26",
  "/casos": "2026-12-26",
  "/sobre-qubelia": "2026-12-26",
  "/area": "2026-12-26",
  "/labs": "2026-12-26",
  "/labs/analisis-gratis": "2026-12-26",
  "/labs/roi-automatizacion": "2026-12-26",
  "/labs/calculadora-coste-software": "2026-12-26",
  "/herramientas/calculadora-irpf": "2026-12-26",
  "/academia": "2026-12-26",
  "/trabaja-con-nosotros": "2026-12-26",
  "/legal/aviso-legal": "2026-12-26",
  "/legal/privacidad": "2026-12-26",
  "/legal/cookies": "2026-12-26",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = postsMeta.map((post) => ({ path: `/blog/${post.slug}`, date: post.updated ?? post.date }));

  return [
    ...Object.entries(PAGES).map(([path, date]) => ({ path, date })),
    ...AREAS.map(({ slug }) => ({ path: `/area/${slug}`, date: "2026-12-26" })),
    { path: "/blog", date: posts.reduce((latest, { date }) => (date > latest ? date : latest), "") },
    ...posts,
  ].map(({ path, date }) => ({ url: canonical(path), lastModified: date }));
}
