import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/common/Container";
import ServicePage from "@/components/experience/ServicePage";
import FaqList from "@/components/marketing/FaqList";
import JsonLd from "@/components/marketing/JsonLd";
import ResourceLinks from "@/components/marketing/ResourceLinks";
import EditorialSection from "@/components/marketing/editorial/EditorialSection";
import {
  CaseInline,
  DecisionDuo,
  DeliverableSheet,
  EditorialFinalCta,
  NumberPanel,
  ProblemNarrative,
  ProcessRail,
  RelatedNav,
  ScenarioRows,
} from "@/components/marketing/editorial/EditorialBlocks";
import {
  AutomationAiHonestStance,
  AutomationBeforeAfter,
  AutomationPrograms,
  AutomationRoiPanel,
} from "@/components/marketing/services/AutomationBlocks";
import Footer from "@/components/sections/Footer";
import Header from "@/components/sections/Header";
import { HOURLY_RATE, MODULES } from "@/app/labs/calculadora-coste-software/config";
import { PRICES, euros, thousands } from "@/content/prices";
import { getService } from "@/content/services";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/jsonld";
import { buildMetadata, canonical } from "@/lib/seo";
import { absoluteUrl } from "@/lib/urls";

export const revalidate = 86400;

const service = getService("automatizacion-integraciones");
const price = PRICES[service.slug];
const connector = MODULES.find((m) => m.id === "erp-crm")!.hours;

export const metadata: Metadata = buildMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: service.href,
});

export default function AutomationServicePage() {
  const breadcrumbData = breadcrumbJsonLd([
    { name: "Inicio", url: absoluteUrl("/") },
    { name: "Servicios", url: absoluteUrl("/servicios") },
    { name: service.shortTitle, url: canonical(service.href) },
  ]);

  const serviceData = serviceJsonLd({
    name: service.shortTitle,
    description: service.metaDescription,
    url: canonical(service.href),
    slug: service.slug,
    areas: ["Sevilla", "España"],
  });

  return (
    <>
      <JsonLd id="ld-automation-breadcrumbs" data={breadcrumbData} />
      <JsonLd id="ld-automation-service" data={serviceData} />
      <JsonLd id="ld-automation-faq" data={faqJsonLd(service.faqs)} />
      <Header />
      <ServicePage
        slug={service.slug}
        claim="Qubelia conecta los programas que ya usas y construye la pieza que falta. Desde Sevilla, para toda España."
        heading="Conectar el programa que ya usas"
        text="Tu programa de gestión se queda. Hacemos que hable con los demás: el CRM, la tienda, el correo o ese Excel que nadie quiere soltar."
        honesty="Si es un solo flujo sencillo, te basta con Make, una herramienta que conecta programas sin programar. Sale más barato."
        facts={[
          { k: "Antes del precio", v: "Vemos si conectan" },
          { k: "Cuándo no", v: "Un solo flujo sencillo" },
        ]}
      >

        {/* ── 01 · Qué se mira antes del precio ── */}
        <EditorialSection
          marker="01"
          eyebrow="Antes del precio"
          title="Qué miramos antes de darte un precio."
        >
          <ProblemNarrative
            items={[
              {
                title: "Si tu programa tiene API",
                description: "Es la puerta por la que otros programas leen y escriben. Miramos si la tiene y con qué plan viene.",
              },
              {
                title: "Qué datos viajan",
                description: "En qué dirección va cada uno y cuál manda si no coinciden.",
              },
              {
                title: "Qué pasa cuando falla",
                description: "Quién se entera y cómo se reintenta.",
              },
            ]}
          />
        </EditorialSection>

        {/* ── 02 · Precio y plazo ── */}
        <EditorialSection
          marker="02"
          eyebrow="Precio y plazo"
          title="Cuánto cuesta y cuánto tarda."
        >
          <NumberPanel
            items={[
              {
                value: `${thousands(price.from)}–${thousands(price.to)}`,
                unit: "€",
                title: "Precio",
                text: "Dos programas conectados o un proceso automatizado. El importe exacto se cierra antes de empezar.",
              },
              {
                value: price.weeks.join("–"),
                unit: "semanas",
                title: "Primera entrega",
                text: "Con algo que tu equipo ya puede usar.",
              },
              {
                value: `${connector.basic}–${connector.advanced}`,
                unit: "horas",
                title: "Un conector de ERP o CRM",
                text: `En nuestra calculadora son de ${thousands(connector.basic * HOURLY_RATE)} a ${euros(connector.advanced * HOURLY_RATE)}, a ${euros(HOURLY_RATE)} la hora. Aparte se suman las pruebas, la gestión y los imprevistos.`,
              },
            ]}
          />
          <Link href="/labs/calculadora-coste-software" className="xp-link mt-8">
            Calcular tu proyecto <span aria-hidden>→</span>
          </Link>
        </EditorialSection>

        {/* ── 03 · Decisión ── */}
        <EditorialSection
          marker="03"
          eyebrow="Decisión"
          title="Cuándo compensa y cuándo te basta con Make."
        >
          <DecisionDuo
            yes={[
              "Varios programas deberían compartir datos y no lo hacen.",
              "El trabajo repetido ya se nota en horas o en errores.",
              "El proceso no puede fallar sin que nadie se entere.",
              "Quieres poder cambiarlo mañana, sin una caja negra.",
            ]}
            no={[
              "Es un solo flujo sencillo: te basta con Make.",
              "Nadie ha decidido todavía cuál es el dato bueno.",
              "Lo que falta es un programa propio, y conectar los de ahora no lo arregla.",
              "Nadie de tu empresa puede decir qué hacer con las excepciones.",
            ]}
          />
        </EditorialSection>

        {/* ── 04 · Programas ── */}
        <EditorialSection
          marker="04"
          id="programas"
          eyebrow="Programas"
          title="Qué deja leer y escribir cada programa."
          lead="Es lo que dice cada fabricante en diciembre de 2026. Antes de darte un precio lo comprobamos con tu cuenta."
        >
          <AutomationPrograms />
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-soft">
            Si tu programa no está en la lista, también lo miramos. Cuando no trae conexión preparada, la construimos.
          </p>
        </EditorialSection>

        {/* ── 05 · Problemas ── */}
        <EditorialSection
          marker="05"
          eyebrow="El problema"
          title="Cuatro señales de que tus programas no se hablan."
        >
          <ProblemNarrative
            intro="Cada una parece poca cosa. Juntas se llevan horas todas las semanas."
            items={service.problems}
          />
        </EditorialSection>

        {/* ── 06 · A mano y conectado ── */}
        <EditorialSection
          marker="06"
          eyebrow="Un ejemplo"
          title="El mismo contacto, a mano y conectado."
          lead="Alguien rellena el formulario de tu web. Esto es lo que pasa en cada caso."
        >
          <AutomationBeforeAfter />
        </EditorialSection>

        {/* ── 07 · Cuentas de ejemplo ── */}
        <EditorialSection
          marker="07"
          eyebrow="Las cuentas"
          title="Un ejemplo de cuentas, para que hagas las tuyas."
          lead="Cuatro tareas repetidas, lo que cuestan a mano y lo que quedaría después. Son cifras de ejemplo: cámbialas por las tuyas en la calculadora."
        >
          <AutomationRoiPanel />
          <Link href="/labs/roi-automatizacion" className="xp-link mt-8">
            Calcular tu ahorro <span aria-hidden>→</span>
          </Link>
        </EditorialSection>

        {/* ── 08 · Situaciones ── */}
        <EditorialSection
          marker="08"
          eyebrow="Situaciones en las que encaja"
          title="ERP y CRM, tareas internas o informes."
        >
          <ScenarioRows items={service.scenarios} />
        </EditorialSection>

        {/* ── 09 · IA ── */}
        <EditorialSection
          marker="09"
          eyebrow="La IA"
          title="Con IA cuando aporta, sin IA cuando no."
          lead="Dónde ahorra horas y dónde encarece el flujo sin aportar nada."
        >
          <AutomationAiHonestStance />
        </EditorialSection>

        {/* ── 10 · Proceso ── */}
        <EditorialSection
          marker="10"
          eyebrow="Cómo trabajamos"
          title="Primero el mapa de datos. Después la construcción."
          variant="narrow"
          lead="Antes de tocar Make, n8n o código, se decide qué programa manda en cada dato y qué pasa cuando algo falla."
        >
          <ProcessRail items={service.process} />
        </EditorialSection>

        {/* ── 11 · Entregables ── */}
        <EditorialSection
          marker="11"
          eyebrow="Qué incluye"
          title="Lo que te queda cuando terminamos."
        >
          <DeliverableSheet
            items={service.deliverables}
            footer="Los avisos llegan por correo o por el chat del equipo. La documentación explica qué hacer cuando algo falla. Si hace falta, formamos a tu equipo."
          />
        </EditorialSection>

        {/* ── 12 · En Sevilla ── */}
        <EditorialSection
          marker="12"
          eyebrow="En Sevilla"
          title="Automatización de procesos en Sevilla: podemos empezar en tu oficina."
          lead="Si tu empresa está en Sevilla o en la provincia, la primera reunión puede ser donde hoy se copian los datos. Son 30 minutos, sin coste."
        >
          <ProblemNarrative
            items={[
              {
                title: "Quién lo hace hoy",
                description: "Nos sentamos con la persona que pasa los datos de un programa a otro. Es quien sabe en qué punto se tuerce.",
              },
              {
                title: "Qué nos apuntamos",
                description: "Qué programas hay, qué dato va de uno a otro, cuántas veces al día y qué pasa cuando llega mal.",
              },
              {
                title: "Qué te decimos",
                description: "Qué conectaríamos primero, o si te basta con Make. Si seguimos adelante, el alcance, el plazo y el precio se cierran antes de construir.",
              },
            ]}
          />
          <Link href="/area/sevilla" className="xp-link mt-8">
            Software a medida en Sevilla <span aria-hidden>→</span>
          </Link>
        </EditorialSection>

        {service.caseStudyIds.length > 0 && (
          <EditorialSection
            marker="13"
            eyebrow="Proyectos"
            title="Qué había que resolver."
          >
            <CaseInline ids={service.caseStudyIds} />
          </EditorialSection>
        )}

        <EditorialSection
          id="faq"
          marker={service.caseStudyIds.length > 0 ? "14" : "13"}
          eyebrow="Preguntas frecuentes"
          title="Lo que se pregunta antes de empezar."
          variant="narrow"
        >
          <FaqList items={service.faqs} />
        </EditorialSection>

        <EditorialSection
          eyebrow="Sigue por aquí"
          title="Otros servicios que se combinan con este."
          variant="narrow"
        >
          <RelatedNav slugs={service.relatedServices} />
        </EditorialSection>

        <EditorialSection
          eyebrow="Recursos relacionados"
          title="Guías y herramientas para preparar la decisión."
          variant="narrow"
        >
          <ResourceLinks posts={service.relatedPosts} labSlugs={service.relatedLabs} />
        </EditorialSection>

        <section className="bg-page pb-8 sm:pb-12">
          <Container>
            <EditorialFinalCta
              kicker="Antes de invertir"
              title="Vemos qué conectar primero."
              body="Son 30 minutos, sin coste. Nos dices qué programas usas y qué dato se copia a mano. Si no compensa conectarlos, te lo decimos."
              secondaryHref="/servicios/software-a-medida"
              secondaryLabel="Ver software a medida"
            />
          </Container>
        </section>
      </ServicePage>
      <Footer />
    </>
  );
}
