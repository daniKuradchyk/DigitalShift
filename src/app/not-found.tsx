import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/common/Container";
import Header from "@/components/sections/Header";
import Footer from "@/components/sections/Footer";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Página no encontrada | Qubelia",
  description: "La página que buscas no existe o ha cambiado de sitio.",
  robots: { index: false, follow: true },
};

const LINKS = [
  { label: "Servicios, precios y plazos", href: "/servicios" },
  { label: "Software a medida en Sevilla", href: "/area/sevilla" },
  { label: "Blog", href: "/blog" },
  { label: "Buscar en la web", href: "/buscar" },
] as const;

/* Next incluye esta página en todas las demás: va sin JavaScript y con lo justo. */
export default function NotFound() {
  return (
    <>
      <Header />
      <main id="contenido" className="bg-page">
        <Container className="grid items-center gap-14 pb-24 pt-16 sm:pb-32 sm:pt-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)]">
          <div>
            <p className="section-tag">Error 404</p>
            <h1 className="mt-7 text-h1">Aquí falta una página.</h1>
            <p className="mt-7 max-w-lg text-lg leading-relaxed text-soft">
              La dirección está mal escrita o la página ha cambiado de sitio. Quizá buscabas una de estas:
            </p>
            <ul className="mt-9 max-w-lg divide-y divide-line border-y border-line">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="block py-4 text-lg text-ink transition-colors hover:text-brand">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {/* El cubo del logo; la pieza que falta, a trazos. */}
          <svg
            viewBox="-88 -142 176 244"
            fill="none"
            strokeLinejoin="round"
            className="mx-auto w-44 text-brand max-lg:-order-1 max-lg:ml-0 lg:w-full"
            aria-hidden
          >
            <g stroke="currentColor" strokeWidth="0.75">
              <path d="M0-100L86.6-50L52-30L0-60L-52-30L-86.6-50Z" fill="currentColor" fillOpacity="0.16" />
              <path d="M0 0L52 30L0 60L-52 30Z" fill="currentColor" fillOpacity="0.16" />
              <path d="M86.6-50V50L0 100V60L52 30V-30Z" fill="currentColor" />
              <path d="M-86.6-50L-52-30V30L0 60V100L-86.6 50Z" fill="currentColor" fillOpacity="0.55" />
              <path d="M0-60V0L-52 30V-30Z" fill="currentColor" />
              <path d="M0-60V0L52 30V-30Z" fill="currentColor" fillOpacity="0.55" />
            </g>
            <path
              d="M0-140L52-110V-50L0-20L-52-50V-110ZM-52-110L0-80L52-110M0-80V-20"
              className="text-ink"
              stroke="currentColor"
              strokeWidth="0.9"
              strokeDasharray="3 3"
            />
          </svg>
        </Container>
      </main>
      <Footer />
    </>
  );
}
