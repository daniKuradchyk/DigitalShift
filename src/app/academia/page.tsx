import type { Metadata } from "next";
import AcademyExperience from "@/components/experience/AcademyExperience";
import JsonLd from "@/components/marketing/JsonLd";
import Footer from "@/components/sections/Footer";
import Header from "@/components/sections/Header";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { buildMetadata, canonical } from "@/lib/seo";

export const revalidate = 86400;

export const metadata: Metadata = buildMetadata({
  title: "Curso online de agentes de IA, en preparación | Qubelia",
  description:
    "Curso online en preparación para quien ya programa: 6 módulos, 18 clases y 18 simuladores para trabajar con agentes de IA y responder de lo que entregas.",
  path: "/academia",
});

export default function Page() {
  return (
    <>
      <JsonLd
        id="ld-academy"
        data={breadcrumbJsonLd([
          { name: "Inicio", url: canonical("/") },
          { name: "Academia", url: canonical("/academia") },
        ])}
      />
      <Header />
      <AcademyExperience />
      <Footer />
    </>
  );
}
