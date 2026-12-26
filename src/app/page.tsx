import type { Metadata } from "next";
import HomeExperience from "@/components/experience/HomeExperience";
import JsonLd from "@/components/marketing/JsonLd";
import Footer from "@/components/sections/Footer";
import Header from "@/components/sections/Header";
import { faqItems } from "@/content/faqs";
import { faqJsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

export const revalidate = 86400;

export const metadata: Metadata = buildMetadata({
  title: "Empresa de software a medida en Sevilla | Qubelia",
  description:
    "Empresa de software a medida en Sevilla: aplicaciones internas, CRM, integraciones y automatización. Alcance, plazo y precio cerrados antes de empezar.",
  path: "/",
});

export default function Page() {
  return (
    <>
      <JsonLd id="ld-home-faq" data={faqJsonLd(faqItems)} />
      <Header />
      <HomeExperience />
      <Footer />
    </>
  );
}
