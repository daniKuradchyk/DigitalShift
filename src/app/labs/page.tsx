import type { Metadata } from "next";
import Container from "@/components/common/Container";
import Button from "@/components/common/Button";
import Breadcrumbs from "@/components/marketing/Breadcrumbs";
import FinalCta from "@/components/marketing/FinalCta";
import Footer from "@/components/sections/Footer";
import Header from "@/components/sections/Header";
import JsonLd from "@/components/marketing/JsonLd";
import { breadcrumbJsonLd, softwareAppJsonLd } from "@/lib/jsonld";
import { buildMetadata, canonical } from "@/lib/seo";
import labs from "@/content/labs.json";

export const revalidate = 86400;

export const metadata: Metadata = buildMetadata({
  title: "Labs Qubelia | Herramientas gratuitas para empresas",
  description:
    "Calcula cuánto ahorras al automatizar un proceso, qué cuesta un software a medida o tu IRPF, y analiza tu negocio. Gratis y sin registro.",
  path: "/labs",
});

type Lab = typeof labs[number];

function labHref(t: Lab) {
  return t.href ?? `/labs/${t.slug}`;
}

const DETAILS: Record<string, { needs: string; gets: string }> = {
  "roi-automatizacion": {
    needs: "Las horas que lleva la tarea al mes, cuántas personas la hacen, qué cuesta su hora y qué costaría automatizarla.",
    gets: "El ahorro al año, los meses para recuperar la inversión y la cuenta a tres años.",
  },
  "calculadora-coste-software": {
    needs: "Una idea de qué tiene que hacer el programa, cuántas personas lo usarán y con qué se conecta.",
    gets: "El precio y las horas en tres escenarios, y las semanas de trabajo.",
  },
  "analisis-gratis": {
    needs: "Conocer cómo trabaja tu empresa. No hay que preparar nada.",
    gets: "Una puntuación por área, los puntos flojos por prioridad, un plan de 90 días y el informe en PDF.",
  },
  "calculadora-irpf-autonomos": {
    needs: "Tus ingresos del año, los gastos deducibles, las cuotas a la Seguridad Social y las retenciones.",
    gets: "Una estimación de lo que sale a pagar o a devolver en 2024, 2025 o 2026. No cubre País Vasco ni Navarra.",
  },
};

function LabIcon({ slug }: { slug: string }) {
  if (slug === "roi-automatizacion") {
    return (
      <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3v18h18" />
        <path d="m6 16 4-6 4 4 5-8" />
        <circle cx="6" cy="16" r="1" fill="currentColor" stroke="none" />
        <circle cx="10" cy="10" r="1" fill="currentColor" stroke="none" />
        <circle cx="14" cy="14" r="1" fill="currentColor" stroke="none" />
        <circle cx="19" cy="6" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (slug === "calculadora-irpf-autonomos") {
    return (
      <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="3" width="16" height="18" rx="1" />
        <path d="M8 7h8M8 11h8M8 15h4" />
      </svg>
    );
  }
  if (slug === "calculadora-coste-software") {
    return (
      <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="3" width="14" height="18" rx="1" />
        <rect x="8" y="6" width="8" height="3" rx="0.5" />
        <path d="M8.5 13h.01M12 13h.01M15.5 13h.01M8.5 17h.01M12 17h.01M15.5 17h.01" />
      </svg>
    );
  }
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 3v18h18" />
      <path d="m7 15 3-4 4 3 4-6" />
      <circle cx="10" cy="11" r="1" />
    </svg>
  );
}

export default function LabsPage() {
  const appSchemas = softwareAppJsonLd(labs.map((t) => ({ title: t.title, desc: t.desc, href: labHref(t) })));

  const heroStats = [
    { value: String(labs.length), label: "Herramientas" },
    { value: "0 €", label: "Gratis y sin registro" },
  ];

  return (
    <>
      <Header />
      <main id="contenido" className="min-h-screen bg-page">
      <JsonLd
        id="ld-labs-breadcrumbs"
        data={breadcrumbJsonLd([
          { name: "Inicio", url: canonical("/") },
          { name: "Labs", url: canonical("/labs") },
        ])}
      />
      {appSchemas.map((schema, i) => (
        <JsonLd key={`ld-lab-${i}`} id={`ld-lab-${i}`} data={schema} />
      ))}

      {/* Hero */}
      <section className="border-b border-line bg-page">
        <Container>
          <div className="pt-14 pb-14 sm:pt-16 sm:pb-16">
            <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Labs" }]} />
            <p className="section-tag">Labs</p>
            <h1 className="mt-8 max-w-4xl text-h1">
              Herramientas <span className="text-brand">gratuitas</span> para tu negocio
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-soft">
              Calculadoras y un análisis para poner números a tu negocio. Entras, contestas y ves el resultado al momento.
            </p>
          </div>

          <dl className="grid grid-cols-2 divide-x divide-line border-t border-line">
            {heroStats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse justify-end px-5 py-8 first:pl-0 sm:px-8 sm:py-10">
                <dt className="mt-1.5 text-sm text-mute">{s.label}</dt>
                <dd className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Available tools */}
      <section aria-labelledby="labs-available-title" className="bg-page py-20 sm:py-24">
        <Container>
          {/* section-tag: es un rótulo, no un titular; la regla global de h1–h3 le imponía la tipografía de titulares */}
          <h2 id="labs-available-title" className="section-tag mb-10">
            Disponibles ahora
          </h2>

          <ul className="grid gap-px bg-line sm:grid-cols-2">
            {labs.map((t) => (
              <li key={t.slug} className="bg-page">
                <div className="flex h-full flex-col p-6 sm:p-8">
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-10 w-10 flex-none items-center justify-center border border-line text-ink">
                      <LabIcon slug={t.slug} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-lg font-semibold leading-snug tracking-tight text-ink">{t.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-soft">{t.desc}</p>
                    </div>
                  </div>

                  {DETAILS[t.slug] && (
                    <dl className="mt-6 divide-y divide-line border-t border-line text-sm leading-relaxed">
                      <div className="py-4">
                        <dt className="font-medium text-ink">Qué necesitas</dt>
                        <dd className="mt-1 text-soft">{DETAILS[t.slug].needs}</dd>
                      </div>
                      <div className="py-4">
                        <dt className="font-medium text-ink">Qué te llevas</dt>
                        <dd className="mt-1 text-soft">{DETAILS[t.slug].gets}</dd>
                      </div>
                    </dl>
                  )}

                  <div className="mt-auto pt-4">
                    <Button as="a" href={labHref(t)} variant="primary" size="sm">
                      {t.cta}
                    </Button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-t border-line bg-page py-20 sm:py-24">
        <Container>
          <FinalCta
            title="Te hacemos una herramienta con tus datos"
            text="Se conecta con los programas que ya usas y hace justo lo que necesitas. La primera conversación son 30 minutos, sin coste."
            secondaryHref="/servicios"
            secondaryLabel="Ver los servicios"
          />
        </Container>
      </section>
      </main>
      <Footer />
    </>
  );
}
