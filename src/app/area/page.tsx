import type { Metadata } from "next";
import Link from "next/link";
import FinalCta from "@/components/marketing/FinalCta";
import JsonLd from "@/components/marketing/JsonLd";
import SpainMap from "@/components/marketing/SpainMap";
import StaticPageFrame from "@/components/marketing/StaticPageFrame";
import { getServices } from "@/content/services";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { buildMetadata, canonical } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Dónde trabajamos: Sevilla, Andalucía y toda España | Qubelia",
  description:
    "Qubelia hace software a medida desde Sevilla para empresas de toda España. Qué cambia si estás en Sevilla, en Andalucía o más lejos, y qué no cambia nunca.",
  path: "/area",
});

const ZONES = [
  {
    name: "Sevilla y provincia",
    text: "La primera reunión puede ser en tu empresa, para ver allí cómo trabajas. Si lo prefieres, la hacemos por videollamada.",
    link: { label: "Software a medida en Sevilla", href: "/area/sevilla" },
  },
  {
    name: "Resto de Andalucía",
    text: "En Málaga, en Córdoba o en cualquier otra provincia, quedamos en persona o por videollamada, según lo que haya que ver. Para enseñarnos un programa basta con compartir pantalla. Para entender un almacén, mejor ir.",
  },
  {
    name: "Resto de España",
    text: "En Madrid, en Barcelona, en Bilbao o donde esté tu empresa, trabajamos en remoto y vamos cuando el proyecto lo pide. Nos reunimos por videollamada y ahí mismo te enseñamos lo que vamos construyendo.",
  },
];

const ALWAYS = [
  "La primera reunión dura 30 minutos y no cuesta nada. Si te basta con un programa ya hecho, te lo diremos.",
  "El alcance, el plazo y el precio se cierran antes de empezar.",
  "Cada quince días ves una demostración con el programa funcionando.",
  "Hablas directamente con quien construye el programa.",
  "El código, los datos y los accesos son tuyos desde el primer día.",
];

export default function AreaPage() {
  return (
    <>
      <JsonLd
        id="ld-area"
        data={breadcrumbJsonLd([
          { name: "Inicio", url: canonical("/") },
          { name: "Dónde trabajamos", url: canonical("/area") },
        ])}
      />
      <StaticPageFrame
        breadcrumbs={[{ label: "Inicio", href: "/" }, { label: "Dónde trabajamos" }]}
        eyebrow="Dónde trabajamos"
        title="Desde Sevilla, para empresas de toda España"
        description="Qubelia tiene su base en Sevilla. Según dónde esté tu empresa, nos vemos en persona o por videollamada. Todo lo demás es igual."
        aside={<SpainMap className="w-full" />}
      >
        <ul className="divide-y divide-line border-y border-line">
          {ZONES.map(({ name, text, link }) => (
            <li key={name} className="grid gap-4 py-8 sm:py-10 lg:grid-cols-12 lg:gap-10">
              <h2 className="text-xl font-semibold leading-tight tracking-tight text-ink sm:text-2xl lg:col-span-5">{name}</h2>
              <div className="lg:col-span-7">
                <p className="max-w-2xl text-base leading-relaxed text-soft">{text}</p>
                {link && (
                  <Link href={link.href} className="xp-link mt-5 text-ink">
                    {link.label} <span aria-hidden>→</span>
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-16 grid gap-12 sm:mt-20 lg:grid-cols-2 lg:gap-16">
          <section>
            <h2 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">Lo que no cambia, estés donde estés</h2>
            <ul className="mt-6 divide-y divide-line border-t border-line text-base leading-relaxed text-soft">
              {ALWAYS.map((item) => (
                <li key={item} className="py-4">
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">Qué podemos construir</h2>
            <ul className="mt-6 divide-y divide-line border-t border-line text-base leading-relaxed">
              {getServices().map((service) => (
                <li key={service.slug} className="py-4">
                  <Link
                    href={service.href}
                    className="font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-brand"
                  >
                    {service.shortTitle}
                  </Link>
                  <span className="mt-1 block text-soft">{service.intent}</span>
                </li>
              ))}
            </ul>
          </section>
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
