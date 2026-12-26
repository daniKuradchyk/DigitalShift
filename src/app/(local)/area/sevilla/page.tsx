import type { Metadata } from "next";
import SevillaExperience from "@/components/experience/SevillaExperience";
import JsonLd from "@/components/marketing/JsonLd";
import Footer from "@/components/sections/Footer";
import Header from "@/components/sections/Header";
import { SEVILLA_FAQS } from "@/content/sevilla";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/jsonld";
import { buildMetadata, canonical } from "@/lib/seo";

export const revalidate = 86400;

const path = "/area/sevilla";
const description =
  "Empresa de desarrollo de software a medida en Sevilla. Precios y plazos publicados, primera reunión en persona y el código, tuyo desde el primer día.";

export const metadata: Metadata = buildMetadata({
  title: "Desarrollo de software a medida en Sevilla: precios y plazos",
  description,
  path,
});

export default function Page() {
  return (
    <>
      <JsonLd
        id="ld-sevilla"
        data={[
          breadcrumbJsonLd([
            { name: "Inicio", url: canonical("/") },
            { name: "Dónde trabajamos", url: canonical("/area") },
            { name: "Sevilla", url: canonical(path) },
          ]),
          serviceJsonLd({
            name: "Software a medida en Sevilla",
            description,
            areaName: "Sevilla",
            url: canonical(path),
            slug: "software-a-medida",
          }),
          faqJsonLd(SEVILLA_FAQS),
        ]}
      />
      <Header />
      <SevillaExperience />
      <Footer />
    </>
  );
}
