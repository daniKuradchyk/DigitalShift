import type { Metadata } from "next";
import Link from "next/link";
import FinalCta from "@/components/marketing/FinalCta";
import StaticPageFrame from "@/components/marketing/StaticPageFrame";
import SpainMap from "@/components/marketing/SpainMap";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { AREAS } from "@/lib/locations";
import { buildMetadata, canonical } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Dónde trabajamos: software a medida en España | Qubelia",
  description:
    "Software a medida desde Sevilla para empresas de toda España. En Andalucía, en persona o en remoto; en el resto, en remoto y con visitas si el proyecto lo pide.",
  path: "/area",
});

const breadcrumbLd = breadcrumbJsonLd([
  { name: "Inicio", url: canonical("/") },
  { name: "Dónde trabajamos", url: canonical("/area") },
]);

export default function AreasIndex() {
  return (
    <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
    <StaticPageFrame
      breadcrumbs={[
        { label: "Inicio", href: "/" },
        { label: "Dónde trabajamos" },
      ]}
      eyebrow="Cobertura"
      title="Dónde trabajamos"
      description="Trabajamos desde Sevilla para empresas de toda España. En Andalucía, en persona o en remoto; en el resto, en remoto y con visitas cuando el proyecto lo pide."
      aside={
        <>
          <SpainMap className="w-full" />
        </>
      }
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {AREAS.map((area) => (
          <Link
            key={area.slug}
            href={`/area/${area.slug}`}
            className="rounded-[4px] border border-line bg-page p-6 transition-colors hover:border-ink"
          >
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-mute">
              {area.mode === "presencial y remoto" ? "Presencial y remoto" : "Remoto + visitas"}
            </p>
            <h2 className="mt-4 text-xl font-semibold tracking-tight text-ink">{area.name}</h2>
            <p className="mt-3 text-sm leading-relaxed text-mute">
              {area.sectors.slice(0, 3).join(" · ")}
            </p>
          </Link>
        ))}
      </div>
      <div className="mt-16 sm:mt-20">
        <FinalCta
          title="Cuéntanos qué proceso quieres arreglar"
          text="Lo vemos en 30 minutos, sin coste. Te decimos qué servicio encaja, por dónde empezar y cuándo no te hace falta ninguno."
          secondaryHref="/servicios"
          secondaryLabel="Ver los servicios"
        />
      </div>
    </StaticPageFrame>
    </>
  );
}
