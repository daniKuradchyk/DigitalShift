import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/common/Container";
import Breadcrumbs from "@/components/marketing/Breadcrumbs";
import Footer from "@/components/sections/Footer";
import Header from "@/components/sections/Header";
import CostCalculator from "./CostCalculator";
import { CONTINGENCY_PCT, HOURLY_RATE, PM_PCT, SCENARIOS } from "./config";
import { STARTING_ESTIMATES } from "./engine";
import { euros, priceBetween, thousands } from "@/content/prices";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { canonical, openGraphImage, titleTemplate } from "@/lib/seo";

const estimate = (projectType: string) =>
  euros(STARTING_ESTIMATES.find((e) => e.projectType === projectType)!.mid.price);

const pageTitle = "Calculadora de coste de software a medida";
const pageDescription = `Nuestra calculadora da ${estimate("herramienta-interna")} para una herramienta interna y ${estimate("portal-clientes")} para un portal de clientes. Cambia las opciones y calcula tu proyecto, sin registro.`;

export const metadata: Metadata = {
  title: titleTemplate(pageTitle),
  description: pageDescription,
  alternates: { canonical: canonical("/labs/calculadora-coste-software") },
  robots: { index: true, follow: true },
  openGraph: {
    title: titleTemplate(pageTitle),
    description: pageDescription,
    url: canonical("/labs/calculadora-coste-software"),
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

const breadcrumbLd = breadcrumbJsonLd([
  { name: "Inicio", url: canonical("/") },
  { name: "Labs", url: canonical("/labs") },
  { name: pageTitle, url: canonical("/labs/calculadora-coste-software") },
]);

export default function CostCalculatorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <Header />
      <main id="contenido" className="bg-page">
      <Container>
        <div className="pt-14 sm:pt-16">
          <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Labs", href: "/labs" }, { label: "Calculadora de coste" }]} />
        </div>

        <section
          aria-labelledby="cost-hero-title"
          className="grid grid-cols-1 gap-x-16 gap-y-12 pb-16 sm:pb-20 lg:grid-cols-2 lg:grid-rows-[auto_1fr]"
        >
          <div>
            <p className="section-tag">Gratis y sin registro</p>

            <h1 id="cost-hero-title" className="mt-8 max-w-xl text-h1">
              Calculadora de coste de software a medida
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-soft">
              La calculadora da {estimate("herramienta-interna")} para una herramienta interna y{" "}
              {estimate("portal-clientes")} para un portal de clientes. Son sus valores de partida: cámbialos y calcula
              tu proyecto.
            </p>
            <a href="#calculadora" className="xp-link mt-8 text-ink">
              Calcular mi proyecto
            </a>
          </div>

          <table className="w-full border-collapse text-left text-sm tabular-nums lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <caption className="pb-4 text-left text-xs font-semibold uppercase tracking-[0.14em] text-mute">
              Cuánto cuesta cada tipo de proyecto
            </caption>
            <thead>
              <tr className="border-y border-line text-[13px] text-mute">
                <th scope="col" className="py-2.5 font-medium">Tipo de proyecto</th>
                <th scope="col" className="px-2 py-2.5 text-right font-medium sm:px-3">Horas</th>
                <th scope="col" className="py-2.5 text-right font-medium">Estimación</th>
              </tr>
            </thead>
            <tbody>
              {STARTING_ESTIMATES.map(({ projectType, label, low, mid, high }) => (
                <tr key={projectType} className="border-b border-line align-baseline">
                  <th scope="row" className="py-2.5 font-medium text-ink">{label}</th>
                  <td className="px-2 py-2.5 text-right text-soft sm:px-3">{thousands(mid.hours)}</td>
                  <td className="whitespace-nowrap py-2.5 text-right">
                    <span className="font-semibold text-ink">{euros(mid.price)}</span>{" "}
                    <span className="block text-xs text-mute">
                      de {thousands(low.price)} a {euros(high.price)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="max-w-xl space-y-3 self-end text-sm leading-relaxed text-soft">
            <p>
              Las cifras salen de la propia calculadora, a {HOURLY_RATE}&nbsp;€ la hora y con sus valores de partida:
              complejidad media, de 50 a 500 usuarios, diseño e infraestructura estándar, pruebas completas y sin añadir
              conexiones con otros programas. No son proyectos hechos. La tabla cuenta el proyecto entero: un primer
              módulo cuesta {priceBetween("software-a-medida")}.
            </p>
            <p>
              Al trabajo se le suma un {PM_PCT * 100}&nbsp;% de gestión y, al conjunto, un {CONTINGENCY_PCT * 100}&nbsp;% para
              imprevistos. La horquilla va del escenario optimista, con un {100 - SCENARIOS.low.mult * 100}&nbsp;% menos de horas, al conservador, con un{" "}
              {SCENARIOS.high.mult * 100 - 100}&nbsp;% más.
            </p>
            <p>
              Los precios de cada servicio están en{" "}
              <Link
                href="/area/sevilla"
                className="font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-brand"
              >
                Software a medida en Sevilla: precios y plazos
              </Link>
              .
            </p>
          </div>
        </section>

        <div id="calculadora" className="border-t border-line py-16 sm:py-20">
          <CostCalculator />
        </div>
      </Container>
      </main>
      <Footer />
    </>
  );
}
