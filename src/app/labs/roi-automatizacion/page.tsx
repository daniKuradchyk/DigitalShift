import type { Metadata } from "next";
import Container from "@/components/common/Container";
import Breadcrumbs from "@/components/marketing/Breadcrumbs";
import Footer from "@/components/sections/Footer";
import Header from "@/components/sections/Header";
import RoiCalculator from "./RoiCalculator";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { canonical, openGraphImage, titleTemplate } from "@/lib/seo";

const pageTitle = "Calculadora de ROI de automatización de procesos";
const pageDescription =
  "Calcula cuánto te cuesta hoy un proceso manual, cuánto ahorras al automatizarlo y en cuántos meses recuperas la inversión. Con tus datos y sin registro.";

export const metadata: Metadata = {
  title: titleTemplate(pageTitle),
  description: pageDescription,
  alternates: { canonical: canonical("/labs/roi-automatizacion") },
  robots: { index: true, follow: true },
  openGraph: {
    title: titleTemplate(pageTitle),
    description: pageDescription,
    url: canonical("/labs/roi-automatizacion"),
    images: openGraphImage(),
    locale: "es_ES",
    type: "website",
    siteName: "Qubelia",
  },
  twitter: {
    card: "summary_large_image",
    title: titleTemplate(pageTitle),
    description: pageDescription,
    images: openGraphImage(),
  },
};

export const revalidate = 86400;

const TRUST_STATS = [
  { k: "Qué calcula", v: "Ahorro, plazo para recuperar la inversión y valor a 3 años" },
  { k: "Cifras de partida", v: "Supuestos nuestros. Cámbialos por tus datos." },
  { k: "Privacidad", v: "Se calcula en tu navegador" },
];

const breadcrumbLd = breadcrumbJsonLd([
  { name: "Inicio", url: canonical("/") },
  { name: "Labs", url: canonical("/labs") },
  { name: pageTitle, url: canonical("/labs/roi-automatizacion") },
]);

export default function RoiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <Header />
      <main id="contenido" className="bg-page">
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @media print {
              .no-print { display: none !important; }
              main { background: #FFFFFF !important; }
              main > div { padding-bottom: 0 !important; } /* si no, sale una hoja en blanco al final */
              .print-break-inside-avoid { break-inside: avoid; }
            }
          `,
        }}
      />

      <Container className="pb-20 sm:pb-24">
        <div className="no-print pt-14 sm:pt-16">
          <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Labs", href: "/labs" }, { label: "Calculadora de ROI" }]} />
        </div>

        {/* Hero editorial */}
        <header>
          <div className="max-w-4xl">
            <p className="section-tag">Gratis y sin registro</p>

            <h1 className="mt-8 text-display">
              Calcula el ROI de automatizar tus procesos manuales.
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-soft">
              Pon las horas, las personas y los errores de un proceso. Verás cuánto ahorras al año, en cuántos meses
              recuperas la inversión y cuánto vale el proyecto a tres años.
            </p>
          </div>

          {/* Trust stats separados por líneas finas */}
          <dl className="mt-12 grid grid-cols-1 divide-y divide-line border-y border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {TRUST_STATS.map((s) => (
              <div key={s.k} className="py-6 sm:px-8 sm:py-8 sm:first:pl-0">
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-mute">{s.k}</dt>
                <dd className="mt-2 text-base font-semibold tracking-tight text-ink">{s.v}</dd>
              </div>
            ))}
          </dl>
        </header>

        {/* Calculator */}
        <div className="mt-16 sm:mt-20">
          <RoiCalculator />
        </div>
      </Container>
      </main>
      <Footer />
    </>
  );
}
