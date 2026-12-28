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
  IntegrationStrip,
  ProblemNarrative,
  ProcessRail,
  RelatedNav,
  ScenarioRows,
} from "@/components/marketing/editorial/EditorialBlocks";
import {
  CrmAdoptionGotchas,
  CrmEntityModel,
  CrmPanelMockup,
  CrmRolesMatrix,
} from "@/components/marketing/services/CrmBlocks";
import Footer from "@/components/sections/Footer";
import Header from "@/components/sections/Header";
import { getService } from "@/content/services";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/jsonld";
import { buildMetadata, canonical } from "@/lib/seo";
import { absoluteUrl } from "@/lib/urls";

export const revalidate = 86400;

const service = getService("crm-intranet-a-medida");

export const metadata: Metadata = buildMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: service.href,
});

export default function CrmServicePage() {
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
      <JsonLd id="ld-crm-breadcrumbs" data={breadcrumbData} />
      <JsonLd id="ld-crm-service" data={serviceData} />
      <JsonLd id="ld-crm-faq" data={faqJsonLd(service.faqs)} />
      <Header />
      <ServicePage
        slug={service.slug}
        claim="Qubelia construye tu CRM o tu intranet con tus fases, tus permisos y tus reglas. Desde Sevilla, para toda España."
        text="Cuando el CRM te obliga a trabajar por fuera, construimos uno que sigue tu proceso. Cada persona ve lo suyo, cada cambio queda registrado y los paneles enseñan lo que necesitas para decidir."
        honesty="Si un HubSpot bien configurado cubre el 90 % de lo que necesitas, quédate con él. A veces lo que hace falta es quien lo configure bien."
        facts={[
          { k: "Permisos", v: "Por rol y estado" },
          { k: "Código y datos", v: "Tuyos, siempre" },
        ]}
      >

        {/* ── 01 · Problemas ── */}
        <EditorialSection
          marker="01"
          eyebrow="El problema"
          title="Cuatro señales de que el CRM se te ha quedado corto."
        >
          <ProblemNarrative
            intro="Empieza con notas en el chat, hojas de Excel paralelas y reglas que solo conoce una persona. Si te suenan estas cuatro señales, el programa ya no sigue a tu empresa."
            items={service.problems}
          />
        </EditorialSection>

        {/* ── 02 · Entity model (signature único) ── */}
        <EditorialSection
          marker="02"
          eyebrow="Modelo de datos"
          title="Tus fichas, con tus nombres."
          lead="Expedientes, contratos, instalaciones o certificados: el sistema se construye sobre lo que tú manejas cada día."
        >
          <CrmEntityModel />
        </EditorialSection>

        {/* ── 03 · Permisos ── */}
        <EditorialSection
          marker="03"
          eyebrow="Permisos"
          title="Cada rol ve lo que tiene que ver. Ni un campo más."
          lead="Los permisos se definen por ficha, por estado y por equipo. Cada acción queda registrada: quién, cuándo y qué cambió. Esta tabla es un ejemplo."
        >
          <CrmRolesMatrix />
        </EditorialSection>

        {/* ── 04 · Decisión ── */}
        <EditorialSection
          marker="04"
          eyebrow="Decisión"
          title="Cuándo construir uno propio y cuándo no."
          lead="A veces basta con reconfigurar el CRM que tienes, o con cambiar de programa. Lo miramos antes de proponerte nada."
        >
          <DecisionDuo
            yes={[
              "Tu proceso tiene fases o reglas que un CRM ya hecho no admite.",
              "Necesitas permisos y paneles distintos por equipo o por estado.",
              "El equipo ya trabaja fuera del sistema, con notas paralelas.",
              "Quieres una base propia para los próximos años.",
            ]}
            no={[
              "Un CRM ya hecho, bien configurado, cubre el 90 % de lo que necesitas.",
              "El proceso aún no está definido.",
              "Solo necesitas poner en marcha una herramienta comercial que ya existe.",
              "Nadie va a mantener el sistema después.",
            ]}
          />
        </EditorialSection>

        {/* ── 05 · Panel por rol ── */}
        <EditorialSection
          marker="05"
          eyebrow="Vista por rol"
          title="Cada persona abre el sistema y ve su trabajo."
        >
          <CrmPanelMockup />
        </EditorialSection>

        {/* ── 06 · Situaciones ── */}
        <EditorialSection
          marker="06"
          eyebrow="Qué construimos"
          title="CRM, intranet o extranet, según tu operativa."
        >
          <ScenarioRows items={service.scenarios} />
        </EditorialSection>

        {/* ── 07 · Lo que tiene dentro ── */}
        <EditorialSection
          marker="07"
          eyebrow="Lo que tiene dentro"
          title="Las piezas que puede llevar."
          lead="Se eligen según tu proceso. No hacen falta todas, y se pueden añadir por fases."
        >
          <IntegrationStrip
            items={[
              "Roles y permisos",
              "Estados y aprobaciones",
              "Historial de cambios",
              "Paneles por rol",
              "Búsqueda y filtros",
              "Documentos y firma",
              "Avisos por correo",
              "Conexión con el ERP y la facturación",
              "Conexión con otros programas",
              "Informes y exportaciones",
              "Acceso con la cuenta de empresa",
              "App móvil",
            ]}
          />
        </EditorialSection>

        {/* ── 08 · Que se use (signature único) ── */}
        <EditorialSection
          marker="08"
          eyebrow="Que se use"
          title="Un CRM sirve si el equipo lo usa."
          lead="Estos seis puntos se deciden antes y durante la construcción."
        >
          <CrmAdoptionGotchas />
        </EditorialSection>

        {/* ── 09 · Proceso ── */}
        <EditorialSection
          marker="09"
          eyebrow="Cómo trabajamos"
          title="Primero el modelo. Después el programa."
          variant="narrow"
          lead="Lo primero es entender tus fichas, sus estados y sus reglas. Si eso está mal, el sistema no se usa."
        >
          <ProcessRail items={service.process} />
        </EditorialSection>

        {/* ── 10 · Entregables ── */}
        <EditorialSection
          marker="10"
          eyebrow="Qué incluye"
          title="Lo que te queda cuando terminamos."
        >
          <DeliverableSheet
            items={service.deliverables}
            footer="El código, los datos y los accesos son tuyos desde el primer día. El sistema admite módulos nuevos sin rehacerlo."
          />
        </EditorialSection>

        {/* ── 11 · En Sevilla ── */}
        <EditorialSection
          marker="11"
          eyebrow="En Sevilla"
          title="CRM a medida en Sevilla: empezamos viendo cómo vendes."
          lead="Un CRM se entiende con el equipo delante. En Sevilla y en la provincia, la primera reunión puede ser en tu oficina."
        >
          <ProblemNarrative
            items={[
              {
                title: "Por dónde entra un cliente",
                description: "La llamada, el formulario, la feria o el WhatsApp. Miramos quién lo recoge y cuánto tarda en contestar.",
              },
              {
                title: "Dónde se apunta",
                description: "El Excel, la libreta o el CRM que nadie rellena. Eso dice qué tiene que hacer el nuevo.",
              },
              {
                title: "En qué momento se pierde",
                description: "El presupuesto que nadie sigue o el aviso que no llega a administración. Por ahí conviene empezar.",
              },
            ]}
          />
          <Link href="/area/sevilla" className="xp-link mt-8">
            Software a medida en Sevilla <span aria-hidden>→</span>
          </Link>
        </EditorialSection>

        {service.caseStudyIds.length > 0 && (
          <EditorialSection
            marker="12"
            eyebrow="Proyectos"
            title="Qué había que resolver."
          >
            <CaseInline ids={service.caseStudyIds} />
          </EditorialSection>
        )}

        <EditorialSection
          id="faq"
          marker={service.caseStudyIds.length > 0 ? "13" : "12"}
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
              title="Vemos si necesitas un sistema propio o te basta con un CRM ya hecho."
              body="Son 30 minutos, sin coste. Repasamos tu proceso contigo. Si hace falta construir, te decimos por qué fase empezar."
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
