import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/common/Container";
import Footer from "@/components/sections/Footer";
import Header from "@/components/sections/Header";
import Breadcrumbs from "@/components/marketing/Breadcrumbs";
import FaqList from "@/components/marketing/FaqList";
import SectionIntro from "@/components/marketing/SectionIntro";
import FinalCta from "@/components/marketing/FinalCta";
import JsonLd from "@/components/marketing/JsonLd";
import {
  HubFitPanels,
  HubProcessTimeline,
  ServicesComparison,
  ServicesTriage,
} from "@/components/marketing/services/ServicesHubBlocks";
import { GRANTS, HERO } from "@/content/home";
import { serviceHubFaqs, serviceHubFit, serviceHubMethod } from "@/content/services";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/jsonld";
import { buildMetadata, canonical } from "@/lib/seo";
import { absoluteUrl } from "@/lib/urls";

export const revalidate = 86400;

export const metadata: Metadata = buildMetadata({
  title: "Servicios: software a medida, web y automatización | Qubelia",
  description:
    "Software a medida, webs, CRM e integraciones para empresas de Sevilla y de toda España. Precio, plazo y cuándo no te conviene cada servicio.",
  path: "/servicios",
});

export default function ServicesPage() {
  const breadcrumbs = [
    { label: "Inicio", href: "/" },
    { label: "Servicios" },
  ];

  const breadcrumbData = breadcrumbJsonLd([
    { name: "Inicio", url: absoluteUrl("/") },
    { name: "Servicios", url: canonical("/servicios") },
  ]);

  return (
    <>
      <JsonLd id="ld-services-breadcrumbs" data={breadcrumbData} />
      <JsonLd id="ld-services-faq" data={faqJsonLd(serviceHubFaqs)} />
      <Header />
      <main id="contenido">
        {/* ═══ HERO ═══ */}
        <section className="bg-page pb-16 pt-14 sm:pb-20 sm:pt-16">
          <Container>
            <Breadcrumbs items={breadcrumbs} />
            <div className="mt-6 max-w-4xl animate-fade-up">
              <SectionIntro
                as="h1"
                eyebrow="Servicios"
                title="Software a medida, webs, CRM e integraciones, con su precio y su plazo"
                description="Desde Sevilla trabajamos cuatro líneas concretas: software a medida, web a medida, automatización e integraciones, y CRM o intranet a medida. Cada una responde a una decisión distinta."
              />
              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                <a href="/#contacto" className="xp-btn">
                  {HERO.cta}
                </a>
                <Link href="/area/sevilla" className="xp-link">
                  Software a medida en Sevilla
                </Link>
              </div>
            </div>

            {/* Cómo se trabaja, en cuatro datos */}
            <div className="mt-12 border-t border-line animate-fade-up delay-200">
              <dl className="grid grid-cols-2 gap-x-6 md:grid-cols-4 md:gap-x-0 md:divide-x md:divide-line">
                {[
                  { label: "Primera reunión", value: "30 minutos, sin coste" },
                  { label: "Alcance, plazo y precio", value: "Cerrados antes de empezar" },
                  { label: "Demostraciones", value: "Cada quince días" },
                  { label: "Código y datos", value: "Tuyos desde el primer día" },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="py-6 md:py-8 md:px-8 first:md:pl-0 last:md:pr-0"
                  >
                    <dt className="text-sm text-mute">{s.label}</dt>
                    <dd className="mt-1.5 text-xl sm:text-2xl font-semibold tracking-tight text-ink">
                      {s.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Container>
        </section>

        {/* ═══ COMPARATIVA DE 4 SERVICIOS ═══ */}
        <section className="border-t border-line bg-page py-20 sm:py-24">
          <Container>
            <SectionIntro
              eyebrow="Comparativa"
              title="Qué servicio te hace falta"
              description="Para cada uno, cuándo conviene, cuándo no, cuánto cuesta y cuánto tarda la primera entrega."
            />

            <div className="mt-14">
              <ServicesComparison />
            </div>

            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 text-ink">
              <Link href={GRANTS.link.href} className="xp-link">
                {GRANTS.link.label}
              </Link>
              <Link href="/area" className="xp-link">
                Dónde trabajamos
              </Link>
            </div>
          </Container>
        </section>

        {/* ═══ TRIAGE — síntoma → servicio ═══ */}
        <section className="border-t border-line bg-surface py-20 sm:py-24">
          <Container>
            <SectionIntro
              eyebrow="Por dónde empezar"
              title="Empieza por lo que te pasa hoy"
              description="Busca lo que te suena y mira qué servicio suele encajar."
            />

            <div className="mt-10">
              <ServicesTriage />
            </div>
          </Container>
        </section>

        {/* ═══ ENCAJE ═══ */}
        <section className="border-t border-line bg-page py-20 sm:py-24">
          <Container>
            <SectionIntro
              eyebrow="Encaje"
              title="Cuándo encajamos y cuándo no"
              description="Si no encajamos, te lo diremos en la primera conversación."
            />

            <div className="mt-10">
              <HubFitPanels yes={serviceHubFit.yes} no={serviceHubFit.no} />
            </div>
          </Container>
        </section>

        {/* ═══ PROCESO ═══ */}
        <section className="border-t border-line bg-surface py-20 sm:py-24">
          <Container>
            <SectionIntro
              eyebrow="Cómo empieza"
              title="Primero una conversación. Después, el alcance."
              description="Nada se construye hasta que el alcance, el plazo y el precio están cerrados."
            />

            <div className="mt-10">
              <HubProcessTimeline items={serviceHubMethod} />
            </div>
          </Container>
        </section>

        {/* ═══ PREGUNTAS ═══ */}
        <section className="border-t border-line bg-page py-20 sm:py-24">
          <Container>
            <SectionIntro eyebrow="Preguntas frecuentes" title="Lo que se pregunta antes de elegir servicio" />

            <div className="mt-10 max-w-3xl">
              <FaqList items={serviceHubFaqs} />
            </div>
          </Container>
        </section>

        {/* ═══ CTA FINAL ═══ */}
        <section className="border-t border-line bg-page py-20 sm:py-24">
          <Container>
            <FinalCta
              title="Cuéntanos qué proceso quieres arreglar"
              text="Lo vemos en 30 minutos, sin coste. Te decimos qué servicio encaja, por dónde empezar y cuándo no te hace falta ninguno."
              secondaryHref="/labs/calculadora-coste-software"
              secondaryLabel="Calcular el coste"
            />
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
