import type { Metadata } from "next";
import Container from "@/components/common/Container";
import ServicePage from "@/components/experience/ServicePage";
import FaqList from "@/components/marketing/FaqList";
import JsonLd from "@/components/marketing/JsonLd";
import ResourceLinks from "@/components/marketing/ResourceLinks";
import EditorialSection from "@/components/marketing/editorial/EditorialSection";
import {
  CaseInline,
  CompareTable,
  DecisionDuo,
  DeliverableSheet,
  EditorialFinalCta,
  NumberPanel,
  ProblemNarrative,
  ProcessRail,
  RelatedNav,
  ScenarioRows,
} from "@/components/marketing/editorial/EditorialBlocks";
import { SoftwareArchitecture, SoftwareCodeExample } from "@/components/marketing/services/SoftwareBlocks";
import Footer from "@/components/sections/Footer";
import Header from "@/components/sections/Header";
import { FULL_PROJECT_FROM, PRICES, euros, thousands, weeksRange } from "@/content/prices";
import { getService } from "@/content/services";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/jsonld";
import { buildMetadata, canonical } from "@/lib/seo";
import { absoluteUrl } from "@/lib/urls";

export const revalidate = 86400;

const service = getService("software-a-medida");
const price = PRICES[service.slug];

export const metadata: Metadata = buildMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: service.href,
});

export default function SoftwareServicePage() {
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
  });

  const faqData = faqJsonLd(service.faqs);

  return (
    <>
      <JsonLd id="ld-software-breadcrumbs" data={breadcrumbData} />
      <JsonLd id="ld-software-service" data={serviceData} />
      <JsonLd id="ld-software-faq" data={faqData} />
      <Header />
      <ServicePage
        slug={service.slug}
        claim="Cuando ningún programa encaja con tu proceso, construimos el que falta."
        text="Herramientas internas, portales de cliente y plataformas operativas. Las hacemos para los procesos que distinguen a tu empresa y que ningún programa ya hecho cubre. Se conectan con lo que ya usas."
        honesty="Si un programa ya hecho cubre el 90 % de tu proceso, te sale mejor contratarlo. Te lo decimos en la primera conversación, que no cuesta nada."
        facts={[
          { k: "Código y datos", v: "Tuyos, siempre" },
          { k: "Si nos dejas", v: "Lo sigue otro equipo" },
        ]}
      >

        {/* ── 01 · Precio y plazo ── */}
        <EditorialSection
          marker="01"
          eyebrow="Inversión y entrega"
          title="Tres números antes de seguir leyendo."
        >
          <NumberPanel
            items={[
              {
                value: price.weeks.join("–"),
                unit: "semanas",
                title: "Primera entrega",
                text: "Un módulo que tu equipo ya puede usar.",
              },
              {
                value: `${thousands(price.from)}–${thousands(price.to)}`,
                unit: "€",
                title: "Primer módulo",
                text: `Un proyecto completo, con integraciones, parte de ${euros(FULL_PROJECT_FROM)}.`,
              },
              {
                value: "15",
                unit: "días",
                title: "Entre demostraciones",
                text: "Ves lo que ya funciona y dices qué encaja y qué no.",
              },
            ]}
          />
        </EditorialSection>

        {/* ── 02 · Problemas ── */}
        <EditorialSection
          marker="02"
          eyebrow="El problema"
          title="Cuando el programa se queda corto, el trabajo se hace por fuera."
        >
          <ProblemNarrative
            intro="Un programa a medida se justifica con horas perdidas, errores que se repiten y datos que no cuadran. Estas son cuatro señales de que hace falta."
            items={service.problems}
          />
        </EditorialSection>

        {/* ── 03 · Programa ya hecho o a medida ── */}
        <EditorialSection
          marker="03"
          eyebrow="Programa ya hecho o a medida"
          title="Qué cambia en los próximos cinco años."
          lead="Un programa ya hecho es la mejor opción para muchos procesos. Cuando no encaja, estas son las diferencias que se notan."
        >
          <CompareTable
            head={["Qué miramos", "Programa ya hecho", "Software a medida"]}
            rows={[
              { name: "Empezar a usarlo", cells: ["Casi inmediato.", `Primera entrega en ${weeksRange(service.slug)}.`] },
              { name: "Encaje con tu proceso", cells: ["Adaptas tu proceso al programa.", "El programa se adapta a tu proceso."] },
              { name: "Permisos y roles", cells: ["Los que traiga el programa.", "Por rol, por ficha y por estado."] },
              {
                name: "Coste a cinco años",
                cells: ["Licencias, mientras lo uses.", "Inversión al principio y mantenimiento después."],
              },
              {
                name: "Integraciones",
                cells: ["Las que ofrezca, según el plan.", "Las que necesites, si el otro programa lo permite."],
              },
              { name: "Datos", cells: ["En los servidores del proveedor.", "A tu nombre desde el primer día."] },
              {
                name: "Cambiar de proveedor",
                cells: ["Toca migrar los datos y volver a empezar.", "Otro equipo puede seguir con el mismo código."],
              },
            ]}
          />
        </EditorialSection>

        {/* ── 04 · Arquitectura en capas (signature único) ── */}
        <EditorialSection
          marker="04"
          eyebrow="Cómo lo construimos"
          title="Tres capas con responsabilidades claras."
          lead="Cada capa hace una sola cosa. Por eso se puede cambiar una regla sin tocar el resto."
        >
          <SoftwareArchitecture />
        </EditorialSection>

        {/* ── 05 · Código de ejemplo ── */}
        <EditorialSection
          marker="05"
          eyebrow="Cómo se ve por dentro"
          title="Las reglas de tu negocio, escritas y a la vista."
        >
          <SoftwareCodeExample />
        </EditorialSection>

        {/* ── 06 · Decisión sí/no ── */}
        <EditorialSection
          marker="06"
          eyebrow="Antes de empezar"
          title="Cuándo merece construirse y cuándo no."
          lead="Es lo primero que miramos en la conversación de 30 minutos."
        >
          <DecisionDuo
            yes={[
              "El proceso es importante y ningún programa ya hecho lo cubre.",
              "Hoy lo sostienes con hojas de cálculo, correos y trabajo doble.",
              "Necesitas permisos, historial o conexiones que tu programa no ofrece.",
              "Quieres una base propia para los próximos años.",
            ]}
            no={[
              "Un programa ya hecho cubre el 90 % de lo que necesitas.",
              "El problema está sin definir y solo se busca «tener una aplicación».",
              "Nadie de tu empresa puede revisar las entregas.",
              "Hace falta un cambio de imagen, y la operativa funciona.",
            ]}
          />
        </EditorialSection>

        {/* ── 07 · Situaciones ── */}
        <EditorialSection
          marker="07"
          eyebrow="Situaciones en las que encaja"
          title="Herramienta interna, portal o plataforma."
        >
          <ScenarioRows items={service.scenarios} />
        </EditorialSection>

        {/* ── 08 · Proceso ── */}
        <EditorialSection
          marker="08"
          eyebrow="Cómo trabajamos"
          title="Primero se cierra el alcance. Después se construye."
          variant="narrow"
          lead="Cada fase termina con algo que puedes ver. Con eso decides si seguimos."
        >
          <ProcessRail items={service.process} />
        </EditorialSection>

        {/* ── 09 · Entregables ── */}
        <EditorialSection
          marker="09"
          eyebrow="Qué incluye"
          title="Lo que te queda cuando terminamos."
        >
          <DeliverableSheet
            items={service.deliverables}
            footer="El código, los datos y los accesos son tuyos desde el primer día. Si quieres, formamos a tu equipo. Mañana puedes seguir con quien prefieras."
          />
        </EditorialSection>

        {service.caseStudyIds.length > 0 && (
          <EditorialSection
            marker="10"
            eyebrow="Proyectos"
            title="Qué había que resolver."
          >
            <CaseInline ids={service.caseStudyIds} />
          </EditorialSection>
        )}

        <EditorialSection
          id="faq"
          marker={service.caseStudyIds.length > 0 ? "11" : "10"}
          eyebrow="Preguntas frecuentes"
          title="Lo que conviene saber antes de firmar."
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
              kicker="Antes de pedir presupuesto"
              title="Empieza por entender si esto merece construirse."
              body="Una conversación de 30 minutos, sin coste. Te decimos si tu caso encaja aquí, si encaja mejor con otro servicio o si hoy no te hace falta nada."
              local="¿Tu empresa está en Sevilla? Vemos el proceso en tu oficina antes de dar un precio."
              secondaryHref="/servicios/automatizacion-integraciones"
              secondaryLabel="Ver automatización"
            />
          </Container>
        </section>
      </ServicePage>
      <Footer />
    </>
  );
}
