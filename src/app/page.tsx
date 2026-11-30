import type { Metadata } from "next";
import HomeExperience from "@/components/experience/HomeExperience";
import JsonLd from "@/components/marketing/JsonLd";
import Footer from "@/components/sections/Footer";
import Header from "@/components/sections/Header";
import { faqItems } from "@/content/faqs";
import { buildMetadata } from "@/lib/seo";

export const revalidate = 86400;

export const metadata: Metadata = buildMetadata({
  title: "Software a medida y automatización para empresas | Qubelia",
  description:
    "Empresa española de software a medida: desarrollo web, automatización de procesos y CRM a medida. Con IA cuando aporta, sin IA cuando no. Sin vendor lock-in.",
  path: "/",
});

export default function Page() {
  const faqData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <>
      <JsonLd id="ld-home-faq" data={faqData} />
      <Header />
      <HomeExperience />
      <Footer />
    </>
  );
}
