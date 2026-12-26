import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/marketing/JsonLd";
import SpainMap from "@/components/marketing/SpainMap";
import StaticPageFrame from "@/components/marketing/StaticPageFrame";
import { CONTACT } from "@/config/contact";
import { getServices } from "@/content/services";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/jsonld";
import { AREAS, getArea } from "@/lib/locations";
import { buildMetadata, canonical } from "@/lib/seo";

type Params = { params: Promise<{ city: string }> };

const cardClass = "rounded-[4px] border border-line bg-page p-6 sm:p-8";

export function generateStaticParams() {
  return AREAS.filter((area) => area.slug !== "sevilla").map((area) => ({ city: area.slug })); // Sevilla tiene página propia
}

export const revalidate = 86400;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { city } = await params;
  const area = getArea(city);
  if (!area) return {};

  return buildMetadata({
    title: `Software a medida en ${area.name} | Qubelia`,
    description: `Software a medida, web e integraciones para empresas de ${area.name} y provincia. Trabajo ${area.mode}. Primera reunión sin coste.`,
    path: `/area/${city}`,
  });
}

export default async function CityPage({ params }: Params) {
  const { city } = await params;
  const area = getArea(city);
  if (!area) {
    notFound();
  }

  const services = getServices();

  return (
    <>
    <StaticPageFrame
      breadcrumbs={[
        { label: "Inicio", href: "/" },
        { label: "Dónde trabajamos", href: "/area" },
        { label: area.name },
      ]}
      eyebrow={`Empresas de ${area.name}`}
      title={`Software a medida y automatización en ${area.name}`}
      description={area.intro}
      aside={
        <>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-mute">Contacto</p>
          <div className="mt-4 space-y-2 text-sm leading-relaxed text-soft">
            <p>{CONTACT.phone}</p>
            <p>{CONTACT.email}</p>
            <p>Base en Sevilla · Trabajo {area.mode}</p>
          </div>
          <SpainMap activeSlug={city} className="mt-6 w-full" />
        </>
      }
    >
      <div className="grid gap-6">
        <section className={cardClass}>
          <h2 className="text-xl font-semibold tracking-tight text-ink">
            Situaciones en las que suele encajar
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-soft">
            {area.scenarios.map((scenario) => (
              <li key={scenario}>{scenario}</li>
            ))}
          </ul>
        </section>

        <section className="grid gap-5 lg:grid-cols-2">
          <article className={cardClass}>
            <h2 className="text-xl font-semibold tracking-tight text-ink">
              Sectores con peso en la zona
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {area.sectors.map((sector) => (
                <li
                  key={sector}
                  className="rounded-[2px] border border-line bg-surface px-3 py-1 text-xs font-medium text-soft"
                >
                  {sector}
                </li>
              ))}
            </ul>
          </article>

          <article className={cardClass}>
            <h2 className="text-xl font-semibold tracking-tight text-ink">Qué podemos construir</h2>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={service.href}
                    className="font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-brand"
                  >
                    {service.shortTitle}
                  </Link>
                  <span className="text-soft"> — {service.intent}</span>
                </li>
              ))}
            </ul>
          </article>
        </section>

        <section className={cardClass}>
          <h2 className="text-xl font-semibold tracking-tight text-ink">Cuéntanos qué proceso te frena</h2>
          <p className="mt-3 text-sm leading-relaxed text-soft">
            La primera reunión dura 30 minutos y no cuesta nada. Si te basta con un programa ya hecho, te
            lo diremos.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/#contacto"
              className="inline-flex items-center justify-center rounded-[2px] bg-ink px-6 py-3 text-sm font-medium tracking-tight text-page transition-colors duration-150 hover:bg-brand-600 hover:text-white"
            >
              Pedir diagnóstico
            </Link>
            <Link
              href="/labs/calculadora-coste-software"
              className="inline-flex items-center justify-center rounded-[2px] border border-line-strong px-6 py-3 text-sm font-medium tracking-tight text-ink transition-colors duration-150 hover:border-ink"
            >
              Calcular el coste
            </Link>
          </div>
        </section>
      </div>
    </StaticPageFrame>
    <JsonLd
      id="ld-area"
      data={[
        breadcrumbJsonLd([
          { name: "Inicio", url: canonical("/") },
          { name: "Dónde trabajamos", url: canonical("/area") },
          { name: area.name, url: canonical(`/area/${city}`) },
        ]),
        serviceJsonLd({
          name: `Software a medida en ${area.name}`,
          description: `Software a medida, web e integraciones para empresas de ${area.name} y provincia.`,
          areaName: area.name,
          url: canonical(`/area/${city}`),
        }),
      ]}
    />
    </>
  );
}
