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
import { WebSeoChecklist, WebStackSnapshot } from "@/components/marketing/services/WebBlocks";
import Footer from "@/components/sections/Footer";
import Header from "@/components/sections/Header";
import { priceRange, weeksRange } from "@/content/prices";
import { getService } from "@/content/services";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/jsonld";
import { buildMetadata, canonical } from "@/lib/seo";
import { absoluteUrl } from "@/lib/urls";

export const revalidate = 86400;

const service = getService("web-a-medida");

export const metadata: Metadata = buildMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: service.href,
});

export default function WebServicePage() {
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
      <JsonLd id="ld-web-breadcrumbs" data={breadcrumbData} />
      <JsonLd id="ld-web-service" data={serviceData} />
      <JsonLd id="ld-web-faq" data={faqJsonLd(service.faqs)} />
      <Header />
      <ServicePage
        slug={service.slug}
        claim="Qubelia diseña y programa webs de empresa rápidas, claras y fáciles de ampliar. Desde Sevilla, para toda España."
        text="Webs de empresa hechas desde cero: qué páginas hacen falta, qué dice cada una y cómo la lee Google. Cargan rápido y se pueden ampliar sin rehacerlas."
        honesty="Si solo necesitas una página temporal o salir del paso, te basta una plantilla. Te sale más barata y la tienes antes."
        facts={[
          { k: "Código", v: "Tuyo, siempre" },
          { k: "Demostraciones", v: "Cada quince días" },
        ]}
      >

        {/* ── 01 · Los límites de Google ── */}
        <EditorialSection
          marker="01"
          eyebrow="Velocidad"
          title="Una web rápida se puede medir."
        >
          <NumberPanel
            items={[
              {
                value: "2,5",
                unit: "segundos o menos",
                title: "Carga del contenido principal (LCP)",
                text: "Lo que tarda en verse lo más grande de la primera pantalla.",
              },
              {
                value: "200",
                unit: "milisegundos o menos",
                title: "Respuesta al pulsar (INP)",
                text: "Lo que tarda la página en reaccionar a un toque o a una tecla.",
              },
              {
                value: "0,1",
                unit: "o menos",
                title: "Saltos de la página (CLS)",
                text: "Lo que se desplaza el contenido por sí solo mientras lees.",
              },
            ]}
          />
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-soft">
            Son los límites que Google considera buenos. Mide tu web y compárala.
          </p>
          <div className="mt-4 flex flex-wrap gap-x-8 gap-y-4">
            <a href="https://pagespeed.web.dev/" rel="noopener" className="xp-link">
              Medir una web en PageSpeed <span aria-hidden>→</span>
            </a>
            <a href="https://web.dev/articles/vitals?hl=es" rel="noopener" className="xp-link">
              Los límites, explicados por Google <span aria-hidden>→</span>
            </a>
          </div>
        </EditorialSection>

        {/* ── 02 · Problemas ── */}
        <EditorialSection
          marker="02"
          eyebrow="El problema"
          title="Cuatro señales de que la web ya no ayuda a vender."
        >
          <ProblemNarrative
            intro="Ninguna se arregla cambiando la foto de la portada. Son de estructura, de mensaje o de medición."
            items={service.problems}
          />
        </EditorialSection>

        {/* ── 03 · Plantilla o a medida ── */}
        <EditorialSection
          marker="03"
          eyebrow="Plantilla o a medida"
          title="La diferencia se nota cuando toca cambiar algo."
          lead="Una plantilla es rápida y barata al principio. El coste llega con los cambios, las extensiones y las actualizaciones."
        >
          <CompareTable
            head={["Qué miramos", "Plantilla", "Web a medida"]}
            rows={[
              { name: "Publicarla", cells: ["En días.", `Primera entrega en ${weeksRange(service.slug)}.`] },
              {
                name: "Velocidad",
                cells: ["Depende del tema y de las extensiones.", "Se mide y se ajusta antes de publicar."],
              },
              { name: "SEO técnico", cells: ["Con extensiones.", "Incluido en el código."] },
              {
                name: "Mantenimiento",
                cells: ["Hay que actualizar el gestor, el tema y cada extensión.", "También hay que actualizarla, pero es una sola pieza: su código."],
              },
              { name: "Cambios", cells: ["Hasta donde deje el tema.", "Los que pida tu negocio."] },
              {
                name: "Coste",
                cells: ["Bajo al principio. Sube con cada apaño.", `${priceRange(service.slug)}, cerrado antes de empezar.`],
              },
            ]}
          />
        </EditorialSection>

        {/* ── 04 · Decisión sí/no ── */}
        <EditorialSection
          marker="04"
          eyebrow="Decisión"
          title="Cuándo hace falta y cuándo basta una plantilla."
          lead="Lo vemos contigo en la primera conversación, antes de hablar de diseño."
        >
          <DecisionDuo
            yes={[
              "La web es parte de cómo vendes.",
              "Quieres aparecer en Google cuando alguien busca lo que haces.",
              "Tiene que conectarse con otros programas o cumplir requisitos que una plantilla resuelve mal.",
              "Necesitas algo propio: un configurador, un área de clientes o un presupuesto en línea.",
            ]}
            no={[
              "Quieres publicar algo rápido, con poco presupuesto y poco plazo.",
              "Todavía no está claro qué vendes ni a quién.",
              "Nadie va a cuidar el contenido después.",
              "Te basta con una sola página, o con algo temporal hecho en un editor de webs.",
            ]}
          />
        </EditorialSection>

        {/* ── 05 · Por dentro ── */}
        <EditorialSection
          marker="05"
          eyebrow="Por dentro"
          title="Lo que lleva la web desde el primer día."
          lead="Todo esto entra en el alcance desde el principio."
        >
          <WebStackSnapshot />
        </EditorialSection>

        {/* ── 06 · SEO técnico checklist ── */}
        <EditorialSection
          marker="06"
          eyebrow="SEO técnico"
          title="Diez puntos que revisamos antes de publicar."
          lead="Google necesita entender cada página y poder rastrearla. Esta es la lista."
        >
          <WebSeoChecklist />
        </EditorialSection>

        {/* ── 07 · Situaciones ── */}
        <EditorialSection
          marker="07"
          eyebrow="Situaciones en las que encaja"
          title="Web de empresa, web comercial o web con blog."
        >
          <ScenarioRows items={service.scenarios} />
        </EditorialSection>

        {/* ── 08 · Proceso ── */}
        <EditorialSection
          marker="08"
          eyebrow="Cómo trabajamos"
          title="Estructura primero. Diseño después. Código al final."
          variant="narrow"
          lead="Antes de programar, apruebas la estructura y el mensaje."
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
            footer="El código y los accesos son tuyos desde el primer día. La documentación explica cómo añadir páginas. Otro programador puede seguir cuando quieras."
          />
        </EditorialSection>

        {/* ── 10 · En Sevilla ── */}
        <EditorialSection
          marker="10"
          eyebrow="En Sevilla"
          title="Diseño y desarrollo web en Sevilla: primero miramos tu web contigo."
          lead="En Sevilla y en la provincia, la primera reunión puede ser en tu empresa. Ten a mano la web que tienes hoy. Si aún no tienes, también vale."
        >
          <ProblemNarrative
            items={[
              {
                title: "Qué no te gusta de tu web",
                description: "Lo que te da vergüenza enseñar, lo que tus clientes no encuentran y lo que no puedes cambiar sin llamar a alguien.",
              },
              {
                title: "Cómo te buscan",
                description: "Qué escribe un cliente en Google cuando necesita lo que haces, y si hoy tienes una página que le conteste.",
              },
              {
                title: "Qué se puede salvar",
                description: "Los textos, las fotos y las direcciones de las páginas que Google ya conoce. A veces basta con arreglar lo que hay, y entonces te lo decimos.",
              },
            ]}
          />
          <Link href="/area/sevilla" className="xp-link mt-8">
            Software a medida en Sevilla <span aria-hidden>→</span>
          </Link>
        </EditorialSection>

        {service.caseStudyIds.length > 0 && (
          <EditorialSection
            marker="11"
            eyebrow="Proyectos"
            title="Qué había que resolver."
          >
            <CaseInline ids={service.caseStudyIds} />
          </EditorialSection>
        )}

        <EditorialSection
          id="faq"
          marker={service.caseStudyIds.length > 0 ? "12" : "11"}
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
              title="Empieza por revisar tu web actual."
              body="Miramos juntos la estructura, el mensaje y la velocidad. Son 30 minutos, sin coste. Te decimos qué se puede arreglar sin rehacerla y cuándo compensa empezar de cero."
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
