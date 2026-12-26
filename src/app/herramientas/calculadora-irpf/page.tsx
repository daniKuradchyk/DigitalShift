import type { Metadata } from "next";
import Container from "@/components/common/Container";
import Button from "@/components/common/Button";
import Breadcrumbs from "@/components/marketing/Breadcrumbs";
import Footer from "@/components/sections/Footer";
import Header from "@/components/sections/Header";
import Calculator from "./Calculator";
import FeedbackForm from "./FeedbackForm";
import { canonical, openGraphImage, titleTemplate } from "@/lib/seo";
import { breadcrumbJsonLd, faqJsonLd, softwareAppJsonLd } from "@/lib/jsonld";

const pageTitle = "Estimador de cuota IRPF anual";
const pageDescription =
  "Estimador de cuota IRPF de 2024, 2025 y 2026 para cuenta ajena, autónomos y pluriactividad. Con desglose por tramos y sin guardar datos.";

export const metadata: Metadata = {
  title: titleTemplate(pageTitle),
  description: pageDescription,
  alternates: { canonical: canonical("/herramientas/calculadora-irpf") },
  robots: { index: true, follow: true },
  openGraph: {
    title: titleTemplate(pageTitle),
    description: pageDescription,
    url: canonical("/herramientas/calculadora-irpf"),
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

const faqItems = [
  {
    q: "¿Esto es asesoramiento fiscal?",
    a: "No. Es una estimación orientativa para entender tu situación. Para casos complejos consulta a un asesor o la AEAT.",
  },
  {
    q: "¿Qué régimen incluye el estimador?",
    a: "Solo el régimen común (AEAT). País Vasco y Navarra tienen su propio impuesto y no están incluidos.",
  },
  {
    q: "¿Las cifras de 2026 son definitivas?",
    a: "Son las publicadas en el BOE hasta el 24 de diciembre de 2026, con el cambio de noviembre: el gasto de difícil justificación de los autónomos sube al 10 %, con un tope de 3.000 €, y la reducción general de módulos también sube al 10 % (al 15 % en las actividades agrarias, que aquí no se calculan). La declaración de 2026 se presenta en la primavera de 2027.",
  },
  {
    q: "¿Se guardan mis datos?",
    a: "No. Los cálculos se hacen en tu navegador y no salen de él. Solo guardamos lo que nos escribas en el formulario de errores, junto con la página y el navegador que usas, si lo envías.",
  },
];

const heroFacts = [
  { label: "Modo", value: "Estimador" },
  { label: "Ejercicio", value: "2024-2026" },
  { label: "Datos", value: "No guardados" },
];

const includedItems = [
  "Cuenta ajena, autónomo (directa simplificada o módulos) y pluriactividad.",
  "Escala general, ahorro y mínimo personal y familiar.",
  "Ventajas por sueldos y rentas bajas.",
  "Suministros y manutención del autónomo.",
];

const excludedItems = [
  "País Vasco y Navarra, que tienen su propio impuesto.",
  "Las escalas y deducciones propias de cada comunidad y la deducción de Ceuta, Melilla y La Palma.",
  "Lo que cobras por alquilar un inmueble, la renta que Hacienda te suma por una segunda vivienda, la discapacidad y los ascendientes a cargo.",
  "Las deducciones por maternidad y por familia numerosa o monoparental, la pensión de alimentos a los hijos y los planes de pensiones.",
  "Las deducciones por vivienda, por donativos y la de 2026 por vivir de alquiler.",
  "La deducción por trabajo exacta si el mismo año cobras un sueldo y una pensión o el paro.",
  "La estimación directa normal, la reducción por empezar una actividad y la de autónomos con un solo cliente.",
  "En módulos, las actividades agrarias y los índices de temporada (hasta 180 días al año) y de actividad nueva.",
];

const methodItems = [
  "Cada renta, con sus gastos y sus reducciones.",
  "Escala general y del ahorro, menos lo que corresponde al mínimo personal y familiar.",
  "Cuota líquida, menos retenciones y pagos a cuenta.",
];

const feedbackItems = [
  "El paso donde viste el error (si lo sabes).",
  "Una descripción breve con el caso.",
  "Tu email solo si quieres respuesta.",
];

const sourceLinks = [
  {
    href: "https://www.boe.es/buscar/act.php?id=BOE-A-2026-3810",
    label: "Deducción por trabajo de 2026 (Real Decreto-ley 5/2026, art. 28)",
  },
  {
    href: "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764",
    label: "Ley del IRPF, texto al día (BOE)",
  },
  {
    href: "https://sede.agenciatributaria.gob.es/Sede/irpf/novedades-impuesto/novedades-normativa-2026.html",
    label: "Novedades de 2026 (AEAT)",
  },
  {
    href: "https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c15-calculo-impuesto-determinacion-cuotas-integras/gravamen-base-liquidable-general/gravamen-estatal.html",
    label: "Escala estatal de la base general (IRPF 2025)",
  },
  {
    href: "https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c15-calculo-impuesto-determinacion-cuotas-integras/gravamen-base-liquidable-general/gravamen-autonomico.html",
    label: "Escalas de las comunidades autónomas (IRPF 2025)",
  },
  {
    href: "https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c15-calculo-impuesto-determinacion-cuotas-integras/gravamen-base-liquidable-ahorro/gravamen-estatal.html",
    label: "Escala del ahorro (IRPF 2025)",
  },
  {
    href: "https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c03-rendimientos-trabajo/rendimiento-neto-trabajo-integrar-base-imponible/esquema-general.html",
    label: "Gastos y reducción del trabajo (IRPF 2025)",
  },
  {
    href: "https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c18-cuota-liquida-resultante-autoliquidacion/deducciones-cuota-liquida-total/deduccion-obtencion-rendimientos-trabajo.html",
    label: "Deducción por rendimientos del trabajo (IRPF 2025)",
  },
  {
    href: "https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c07-rendimientos-actividades-economicas-estimacion-directa/cuadro-resumen.html",
    label: "Estimación directa simplificada (IRPF 2025)",
  },
  {
    href: "https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c07-rendimientos-actividades-economicas-estimacion-directa/fase-3-determinacion-rendimiento-neto-total/reducciones-generales-ejercicio/reduccion-contribuyentes-rentas-no-exentas.html",
    label: "Reducción por rentas de menos de 12.000 € (IRPF 2025)",
  },
  {
    href: "https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c07-rendimientos-actividades-economicas-estimacion-directa/fase-1-determinacion-rendimiento-neto/gastos-fiscalmente-deducibles/servicios-exteriores/suministros.html",
    label: "Suministros de la vivienda del autónomo (IRPF 2025)",
  },
  {
    href: "https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c07-rendimientos-actividades-economicas-estimacion-directa/fase-1-determinacion-rendimiento-neto/gastos-fiscalmente-deducibles/gastos-titular-actividad.html",
    label: "Manutención y cuota de autónomo (IRPF 2025)",
  },
  {
    href: "https://sede.agenciatributaria.gob.es/Sede/irpf/empresarios-individuales-profesionales/regimenes-determinar-rendimiento-actividad/estimacion-objetiva.html",
    label: "Módulos: quién puede y con qué límites (AEAT)",
  },
  {
    href: "https://www.boe.es/buscar/act.php?id=BOE-A-2025-25272",
    label: "Módulos de 2026 (Orden HAC/1425/2025)",
  },
  {
    href: "https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c14-adecuacion-impuesto-circunstancias-personales/cuadro-resumen-minimo-personal-familiar.html",
    label: "Mínimo personal y familiar (IRPF 2025)",
  },
  {
    href: "https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c13-determinacion-renta-contribuyente-sujeta-gravamen/reducciones-base-imponible-general/reduccion-tributacion-conjunta.html",
    label: "Reducción por tributación conjunta (IRPF 2025)",
  },
];

const listItem = "py-3 text-sm leading-relaxed text-soft first:pt-0 last:pb-0";
const panelTitle = "text-xs font-semibold uppercase tracking-[0.14em] text-mute";

export default function CalculatorPage() {
  const faqLd = faqJsonLd(faqItems);
  const breadcrumbLd = breadcrumbJsonLd([
    { name: "Inicio", url: canonical("/") },
    { name: "Labs", url: canonical("/labs") },
    { name: pageTitle, url: canonical("/herramientas/calculadora-irpf") },
  ]);
  const appLd = softwareAppJsonLd([
    { title: pageTitle, desc: pageDescription, href: "/herramientas/calculadora-irpf" },
  ])[0];

  return (
    <>
      {/* JSON-LD en el HTML del servidor: con <Script strategy="afterInteractive"> el
          bloque sólo existía tras hidratar y no llegaba al HTML rastreado. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appLd) }} />
      <Header />
      <main id="contenido" className="bg-page">

      {/* Hero */}
      <section className="border-b border-line">
        <Container className="pt-14 sm:pt-16">
          <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Labs", href: "/labs" }, { label: "Calculadora de IRPF" }]} />
          <div className="grid gap-12 pb-16 sm:pb-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:pb-24">
            <div>
              <p className="section-tag">Herramienta gratuita</p>

              <h1 className="mt-8 max-w-2xl text-h1">Estimador de cuota IRPF anual</h1>

              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-soft">
                Estimación rápida para cuenta ajena, autónomo (directa simplificada o módulos) o pluriactividad. Incluye desglose por
                tramos, la deducción por trabajo y avisos de precisión.
              </p>

              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Button as="a" href="#calculadora" variant="shine" size="lg" className="w-full sm:w-auto">Ir al estimador</Button>
                <Button as="a" href="#metodologia" variant="ghost" size="lg" className="w-full sm:w-auto">Fuentes y metodología</Button>
              </div>

              <dl className="mt-12 grid grid-cols-1 divide-y divide-line border-t border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                {heroFacts.map((fact) => (
                  <div key={fact.label} className="py-6 sm:px-6 sm:first:pl-0 sm:last:pr-0">
                    <dt className={panelTitle}>{fact.label}</dt>
                    <dd className="mt-2 text-2xl font-semibold tracking-tight text-ink">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <aside className="space-y-6 lg:border-l lg:border-line lg:pl-12">
              <div className="border border-line bg-page p-6 rounded-[4px]">
                <p className={panelTitle}>Incluye</p>
                <ul className="mt-4 divide-y divide-line">
                  {includedItems.map((item) => (
                    <li key={item} className={listItem}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="border-l-2 border-brand bg-surface px-5 py-4 text-sm leading-relaxed text-soft">
                No sirve para País Vasco ni Navarra, y deja fuera los alquileres que cobras, la discapacidad y las deducciones de tu
                comunidad, entre otros casos.{" "}
                <a
                  href="#no-incluye"
                  className="font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-brand hover:text-brand"
                >
                  Qué más no incluye
                </a>
              </div>

              <div>
                <p className={panelTitle}>Nota legal</p>
                <p className="mt-3 text-sm leading-relaxed text-mute">
                  Estimación orientativa. No sustituye asesoramiento profesional. La normativa cambia cada año y en cada comunidad.
                </p>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {/* Calculadora */}
      <section id="calculadora" className="scroll-mt-24 border-b border-line bg-surface py-16 sm:py-20 lg:py-24">
        <Container>
          <Calculator />
        </Container>
      </section>

      {/* Fuentes y metodologia */}
      <section id="metodologia" className="scroll-mt-24 border-b border-line py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <p className="section-tag">Metodología</p>
              <h2 className="mt-6 text-h2">Fuentes y metodología</h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-soft">
                Los cálculos usan las reglas de cada año. La parte autonómica es una aproximación: usa la misma escala para todas las comunidades, también si eliges la tuya.
              </p>

              <ul className="mt-8 divide-y divide-line border-y border-line">
                {sourceLinks.map((source) => (
                  <li key={source.href}>
                    <a
                      href={source.href}
                      className="block py-3.5 text-sm font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-brand hover:text-brand"
                    >
                      {source.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6 lg:border-l lg:border-line lg:pl-12">
              <div className="border border-line bg-page p-6 rounded-[4px]">
                <p className={panelTitle}>Cómo se calcula</p>
                <ul className="mt-4 divide-y divide-line">
                  {methodItems.map((item) => (
                    <li key={item} className={listItem}>{item}</li>
                  ))}
                </ul>
              </div>

              <div id="no-incluye" className="scroll-mt-28 border border-line bg-page p-6 rounded-[4px]">
                <p className={panelTitle}>Qué no incluye</p>
                <ul className="mt-4 divide-y divide-line">
                  {excludedItems.map((item) => (
                    <li key={item} className={listItem}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="border-l-2 border-brand bg-surface px-5 py-4 text-sm leading-relaxed text-soft">
                Si necesitas adaptar el estimador a un caso real o integrar tus datos, escríbenos desde el formulario de contacto.
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Feedback */}
      <section id="feedback" className="scroll-mt-24 border-b border-line bg-surface py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-16">
            <div>
              <p className="section-tag">Feedback</p>
              <h2 className="mt-6 text-h2">Feedback para mejorar el estimador</h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-soft">
                Si detectas un error en el cálculo o en los datos, cuéntanoslo aquí. Revisamos cada mensaje y ajustamos la herramienta.
              </p>

              <div className="mt-8 border border-line bg-page p-6 rounded-[4px]">
                <p className={panelTitle}>Qué necesitamos</p>
                <ul className="mt-4 divide-y divide-line">
                  {feedbackItems.map((item) => (
                    <li key={item} className={listItem}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <FeedbackForm />
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="max-w-2xl">
            <p className="section-tag">FAQ</p>
            <h2 className="mt-6 text-h2">Preguntas frecuentes</h2>
            <p className="mt-5 text-base leading-relaxed text-soft">Respuestas rápidas sobre el alcance del estimador.</p>
          </div>

          <div className="mt-10 divide-y divide-line border-y border-line">
            {faqItems.map((item) => (
              <details key={item.q} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-base font-medium leading-snug text-ink [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span aria-hidden className="flex-none text-ink">
                    <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                      <path d="M10 4v12" className="group-open:hidden" />
                      <path d="M4 10h12" />
                    </svg>
                  </span>
                </summary>
                <p className="max-w-3xl pb-5 text-sm leading-relaxed text-soft">{item.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>
      </main>
      <Footer />
    </>
  );
}
