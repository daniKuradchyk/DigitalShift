import type { Metadata } from "next";
import Container from "@/components/common/Container";
import Breadcrumbs from "@/components/marketing/Breadcrumbs";
import JsonLd from "@/components/marketing/JsonLd";
import Button from "@/components/common/Button";
import Header from "@/components/sections/Header";
import Footer from "@/components/sections/Footer";
import { HERO } from "@/content/home";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/urls";
import cases from "@/content/cases.json";

export const revalidate = 86400;

export const metadata: Metadata = buildMetadata({
  title: "Proyectos de software a medida e integraciones | Qubelia",
  description:
    "Proyectos de software a medida, integraciones y automatización: qué problema había y qué se construyó en cada uno.",
  path: "/casos",
});

export default function CasosPage() {
  const breadcrumbData = breadcrumbJsonLd([
    { name: "Inicio", url: absoluteUrl("/") },
    { name: "Proyectos", url: absoluteUrl("/casos") },
  ]);

  return (
    <>
      <JsonLd id="ld-casos-breadcrumbs" data={breadcrumbData} />
      <Header />
      <main id="contenido">
        {/* ── Cabecera ───────────────────────────────────────────── */}
        <section className="bg-page">
          <Container className="pt-14 pb-16 sm:pt-16 sm:pb-20">
            <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Proyectos" }]} />

            <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <p className="section-tag">Proyectos</p>
                <h1 className="mt-7 text-h1">Proyectos</h1>
              </div>
              <div className="lg:col-span-5 lg:pt-3">
                <p className="text-lg leading-relaxed text-soft">
                  Qué problema había y qué se construyó en cada uno.
                </p>
              </div>
            </div>
          </Container>
        </section>

        {/* ── Tarjetas de proyecto ───────────────────────────────── */}
        <section className="border-t border-line bg-surface">
          <Container className="py-16 sm:py-20">
            <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
              {cases.map((c) => {
                const [headline, ...secondary] = c.highlights;

                return (
                  <article key={c.client} className="flex flex-col bg-page p-8">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">
                      {c.sector} · {c.period}
                    </p>

                    <h2 className="mt-3 text-xl font-semibold tracking-tight text-ink">
                      {c.client}
                    </h2>

                    <p className="mt-4 flex-1 text-[15px] leading-relaxed text-soft">
                      {c.challenge}
                    </p>

                    <div className="mt-8 border-t border-line pt-6">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">
                        En resumen
                      </p>

                      {headline ? (
                        <p className="mt-4 text-2xl font-semibold leading-snug tracking-tight text-ink">
                          {headline}
                        </p>
                      ) : null}

                      {secondary.length > 0 ? (
                        <ul className="mt-5 divide-y divide-line border-t border-line">
                          {secondary.map((h) => (
                            <li key={h} className="py-3 text-sm leading-snug text-soft">
                              {h}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  </article>
                );
              })}
            </div>
          </Container>
        </section>

        {/* ── CTA final ──────────────────────────────────────────── */}
        <section className="border-t border-line bg-page">
          <Container className="py-16 sm:py-20">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <h2 className="text-h3">¿Tienes un proceso parecido?</h2>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-soft">
                  Lo vemos en 30 minutos, sin coste. Si no te hace falta un programa a medida, te lo diremos.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
                <Button as="a" href="/#contacto" variant="primary">
                  {HERO.cta}
                </Button>
                <Button as="a" href="/servicios" variant="ghost">
                  Ver servicios
                </Button>
              </div>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
