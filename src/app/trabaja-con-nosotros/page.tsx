import type { Metadata } from "next";
import CareersExperience from "@/components/experience/CareersExperience";
import JsonLd from "@/components/marketing/JsonLd";
import Footer from "@/components/sections/Footer";
import Header from "@/components/sections/Header";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { buildMetadata, canonical } from "@/lib/seo";

export const revalidate = 86400;

export const metadata: Metadata = buildMetadata({
  title: "Trabaja con nosotros | Qubelia, software a medida en Sevilla",
  description:
    "Candidatura abierta en Qubelia, software a medida en Sevilla. Hoy no hay vacantes publicadas: escribe tu nombre y cuéntanos qué has hecho.",
  path: "/trabaja-con-nosotros",
});

export default function Page() {
  return (
    <>
      <JsonLd
        id="ld-careers"
        data={breadcrumbJsonLd([
          { name: "Inicio", url: canonical("/") },
          { name: "Trabaja con nosotros", url: canonical("/trabaja-con-nosotros") },
        ])}
      />
      <Header />
      <CareersExperience />
      <Footer />
    </>
  );
}
