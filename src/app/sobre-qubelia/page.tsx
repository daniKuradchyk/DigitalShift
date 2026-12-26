import type { Metadata } from "next";
import AboutExperience from "@/components/experience/AboutExperience";
import JsonLd from "@/components/marketing/JsonLd";
import Footer from "@/components/sections/Footer";
import Header from "@/components/sections/Header";
import { ORGANIZATION_ID, breadcrumbJsonLd } from "@/lib/jsonld";
import { buildMetadata, canonical } from "@/lib/seo";

export const revalidate = 86400;

const path = "/sobre-qubelia";

export const metadata: Metadata = buildMetadata({
  title: "Qué es Qubelia: software a medida desde Sevilla | Qubelia",
  description:
    "Qubelia es una empresa de software a medida con base en Sevilla. Qué hace, cuánto cuesta, qué firma siempre y qué proyectos no acepta.",
  path,
});

export default function Page() {
  return (
    <>
      <JsonLd
        id="ld-about"
        data={[
          breadcrumbJsonLd([
            { name: "Inicio", url: canonical("/") },
            { name: "Qué es Qubelia", url: canonical(path) },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "AboutPage",
            url: canonical(path),
            mainEntity: { "@id": ORGANIZATION_ID },
          },
        ]}
      />
      <Header />
      <AboutExperience />
      <Footer />
    </>
  );
}
