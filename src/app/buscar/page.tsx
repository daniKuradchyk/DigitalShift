/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Metadata } from "next";
import Link from "next/link";
import Button from "@/components/common/Button";
import StaticPageFrame from "@/components/marketing/StaticPageFrame";
import { buildMetadata, canonical, titleTemplate } from "@/lib/seo";
import { searchSite } from "@/lib/search";

export const dynamic = "force-dynamic";
export const revalidate = 0;

type SearchParams = Record<string, string | string[] | undefined>;

function getQuery(sp: SearchParams, key: string) {
  const raw = sp?.[key];
  return Array.isArray(raw) ? (raw[0] ?? "") : (raw ?? "");
}

export async function generateMetadata({ searchParams }: { searchParams: any }): Promise<Metadata> {
  const sp = (await searchParams) as SearchParams | undefined;
  const q = getQuery(sp ?? {}, "q").trim();

  if (!q) {
    return {
      ...buildMetadata({
        title: "Buscar en Qubelia",
        description:
          "Busca en los servicios, el blog, las herramientas gratuitas y las zonas donde trabajamos.",
        path: "/buscar",
      }),
      robots: { index: false, follow: true },
    };
  }

  return {
    title: titleTemplate(`Buscar: ${q}`),
    description: `Resultados de búsqueda para «${q}» en servicios, blog y herramientas de Qubelia.`,
    alternates: { canonical: canonical("/buscar") },
    robots: { index: false, follow: false },
  };
}

export default async function SearchPage({ searchParams }: { searchParams: any }) {
  const sp = (await searchParams) as SearchParams | undefined;
  const q = getQuery(sp ?? {}, "q").trim();
  const results = q ? searchSite(q) : [];

  return (
    <StaticPageFrame
      breadcrumbs={[
        { label: "Inicio", href: "/" },
        { label: "Buscar" },
      ]}
      eyebrow="Búsqueda"
      title={q ? `Resultados para «${q}»` : "Buscar en Qubelia"}
      description={
        results.length > 0
          ? `${results.length} ${results.length === 1 ? "página encontrada" : "páginas encontradas"}.`
          : "En los servicios, el blog, las herramientas gratuitas y las zonas donde trabajamos."
      }
      // Con una búsqueda hecha, lo primero son los resultados: en móvil las sugerencias los empujaban fuera de la pantalla.
      aside={q ? null : (
        <>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-mute">Sugerencias</p>
          <ul className="mt-4 divide-y divide-line border-t border-line">
            {["software a medida", "integraciones ERP", "ROI automatización", "CRM"].map((term) => (
              <li key={term}>
                <Link
                  href={`/buscar?q=${encodeURIComponent(term)}`}
                  className="block py-2.5 text-sm text-soft transition-colors hover:text-brand"
                >
                  {term}
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    >
      <div className="max-w-4xl">
        {/* ── Formulario ─────────────────────────────────────────── */}
        <form action="/buscar" method="get">
          <label htmlFor="q" className="block text-sm font-medium text-ink">
            Término de búsqueda
          </label>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <input
              id="q"
              name="q"
              type="text"
              defaultValue={q}
              placeholder="Ej. software a medida, integraciones ERP, ROI automatización"
              className="w-full px-4 py-3.5 text-base"
              autoComplete="off"
            />
            <Button type="submit" variant="primary" className="flex-none sm:w-auto">
              Buscar
            </Button>
          </div>
        </form>

        {/* ── Estados vacíos ─────────────────────────────────────── */}
        {!q ? (
          <p className="mt-10 border-t border-line pt-8 text-[15px] leading-relaxed text-soft">
            Introduce un término para buscar en los servicios, el blog, las herramientas gratuitas y las
            zonas donde trabajamos. La búsqueda ignora mayúsculas y tildes.
          </p>
        ) : null}

        {q && results.length === 0 ? (
          <p className="mt-10 border-t border-line pt-8 text-[15px] leading-relaxed text-soft">
            No hay resultados para <strong className="font-semibold text-ink wrap-anywhere">{q}</strong>. Prueba
            con otro término o navega por los{" "}
            <Link
              href="/servicios"
              className="font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-brand"
            >
              servicios
            </Link>{" "}
            o el{" "}
            <Link
              href="/blog"
              className="font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-brand"
            >
              blog
            </Link>
            .
          </p>
        ) : null}

        {/* ── Resultados ─────────────────────────────────────────── */}
        {results.length > 0 ? (
          <ul className="mt-10 divide-y divide-line border-y border-line">
            {results.map((result) => (
              <li key={result.href} className="py-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">
                  {result.type}
                </p>
                <Link
                  href={result.href}
                  className="mt-2 block text-lg font-semibold tracking-tight text-ink transition-colors hover:text-brand"
                >
                  {result.title}
                </Link>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-soft">{result.excerpt}</p>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </StaticPageFrame>
  );
}
