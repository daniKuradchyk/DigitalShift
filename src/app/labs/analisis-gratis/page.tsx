import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/common/Container";
import Button from "@/components/common/Button";
import Breadcrumbs from "@/components/marketing/Breadcrumbs";
import Footer from "@/components/sections/Footer";
import Header from "@/components/sections/Header";
import AuditWizard from "./AuditWizard";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { canonical, openGraphImage, titleTemplate } from "@/lib/seo";

const pageTitle = "Análisis gratuito de tu negocio";
const pageDescription =
  "Completa diez pasos sobre tu negocio y mira tu puntuación por área, los puntos flojos por prioridad y un plan de 90 días. Gratis y sin registro.";

export const metadata: Metadata = {
  title: titleTemplate(pageTitle),
  description: pageDescription,
  alternates: { canonical: canonical("/labs/analisis-gratis") },
  robots: { index: true, follow: true },
  openGraph: {
    title: titleTemplate(pageTitle),
    description: pageDescription,
    url: canonical("/labs/analisis-gratis"),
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

const facts = [
  { label: "Recorrido", value: "10 pasos" },
  { label: "Duración", value: "Unos 10 minutos" },
  { label: "Registro", value: "No hace falta" },
];

const benefits = [
  "Una puntuación de 0 a 100 en ocho áreas de tu negocio.",
  "Los puntos flojos, ordenados por prioridad.",
  "Los primeros pasos y un plan de 90 días.",
  "El informe en PDF. Lo descargas sin dejar tus datos.",
];

const breadcrumbLd = breadcrumbJsonLd([
  { name: "Inicio", url: canonical("/") },
  { name: "Labs", url: canonical("/labs") },
  { name: pageTitle, url: canonical("/labs/analisis-gratis") },
]);

export default function AuditPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <Header />
      <main id="contenido" className="bg-page">
      <Container>
        <div className="pt-14 sm:pt-16">
          <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Labs", href: "/labs" }, { label: "Análisis gratuito" }]} />
        </div>

        <section className="grid items-start gap-10 pb-16 sm:pb-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <p className="section-tag">Herramienta gratuita</p>

            <h1 className="mt-8 max-w-xl text-h1">Análisis gratuito de tu negocio</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-soft">
              Contesta unas preguntas sobre cómo trabajas. Verás qué áreas van bien, cuáles flojean y por dónde empezar.
            </p>

            <Button as="a" href="#analisis" variant="primary" size="lg" className="mt-9 w-full sm:w-auto">Empezar el análisis</Button>

            <dl className="mt-12 grid grid-cols-1 divide-y divide-line border-t border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {facts.map((f) => (
                <div key={f.label} className="py-6 sm:px-6 sm:py-8 sm:first:pl-0">
                  <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-mute">{f.label}</dt>
                  <dd className="mt-2 text-xl font-semibold tracking-tight text-ink">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="space-y-6">
            <div className="border border-line bg-page p-6 sm:p-8">
              <h2 className="section-tag">Qué te llevas</h2>
              <ul className="mt-5 divide-y divide-line border-t border-line">
                {benefits.map((b, index) => (
                  <li key={b} className="flex items-start gap-4 py-4">
                    <span className="mt-0.5 flex-none text-sm font-medium tabular-nums text-faint">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm leading-relaxed text-soft">{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-line bg-page p-6 sm:p-8">
              <h2 className="section-tag">Cómo se calcula</h2>
              <p className="mt-4 text-sm leading-relaxed text-soft">
                Cada respuesta suma puntos en su área. Tu sector decide cuánto pesa cada área en la puntuación global.
                Comparamos tu resultado con una referencia orientativa. La pone Qubelia y no sale de medir a otras empresas.
              </p>
            </div>

            <div className="border border-line bg-page p-6 sm:p-8">
              <h2 className="section-tag">Privacidad</h2>
              <p className="mt-4 text-sm leading-relaxed text-soft">
                Al ver el resultado guardamos tus respuestas, la puntuación y qué navegador usas. Tu nombre y tu correo
                solo los guardamos si nos los dejas. Tienes el resto en la{" "}
                <Link
                  href="/legal/privacidad"
                  className="font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-brand"
                >
                  política de privacidad
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        <section id="analisis" className="scroll-mt-24 border-t border-line py-16 sm:py-20">
          <AuditWizard pdfByEmail={process.env.LABS_AUDIT_EMAIL_ENABLED === "true"} />
        </section>
      </Container>
      </main>
      <Footer />
    </>
  );
}
