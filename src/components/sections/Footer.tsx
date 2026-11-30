"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCookieConsent } from "@/components/cookies/CookieConsentProvider";
import { Clock, Rise, TrackedLink } from "@/components/experience/motion";
import { CONTACT } from "@/config/contact";
import { getServices } from "@/content/services";
import { AREAS } from "@/lib/locations";

const legal = [
  { label: "Aviso legal", href: "/legal/aviso-legal" },
  { label: "Privacidad", href: "/legal/privacidad" },
  { label: "Cookies", href: "/legal/cookies" },
];

/* Pie sobre el azul de marca, igual en los dos temas: enlaza todo el sitio
   y cierra con el nombre a sangre. */
export default function Footer() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { openPreferences } = useCookieConsent();
  const services = getServices();

  return (
    <footer className="xp-foot">
      <div className="xp-foot__grid">
        <div className="xp-foot__about">
          <p>
            Software a medida, automatización y sistemas internos para empresas que han crecido más que sus
            herramientas.
          </p>
          <p>Sevilla · España</p>
        </div>

        <nav aria-label="Servicios">
          <p className="xp-foot__title">Servicios</p>
          {services.map((service) => (
            <Link key={service.slug} href={service.href}>
              {service.shortTitle}
            </Link>
          ))}
          <Link href="/servicios">Ver todos los servicios</Link>
        </nav>

        <nav aria-label="Recursos">
          <p className="xp-foot__title">Recursos</p>
          <Link href="/casos">Casos de éxito</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/labs">Herramientas gratuitas</Link>
          <Link href="/labs/analisis-gratis">Análisis gratuito</Link>
          <Link href="/labs/roi-automatizacion">Calculadora ROI</Link>
          <Link href="/labs/calculadora-coste-software">Calculadora coste software</Link>
          <Link href="/herramientas/calculadora-irpf">Calculadora IRPF</Link>
          <Link href="/buscar">Buscar</Link>
          <Link href={isHome ? "#faq" : "/#faq"}>Preguntas frecuentes</Link>
        </nav>

        <nav aria-label="Dónde trabajamos">
          <p className="xp-foot__title">Dónde trabajamos</p>
          {AREAS.slice(0, 6).map((area) => (
            <Link key={area.slug} href={`/area/${area.slug}`}>
              {area.name}
            </Link>
          ))}
          <Link href="/area">Todas las zonas</Link>
        </nav>

        <div className="xp-foot__contact">
          <p className="xp-foot__title">Contacto</p>
          <p>
            Calle Torrelodones 84B
            <br />
            41016 Sevilla, España
          </p>
          <TrackedLink channel="email" placement="footer" href={`mailto:${CONTACT.email}`}>
            {CONTACT.email}
          </TrackedLink>
          <TrackedLink channel="phone" placement="footer" href={CONTACT.phoneHref}>
            {CONTACT.phone}
          </TrackedLink>
          {legal.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
          <button type="button" onClick={openPreferences}>
            Configurar cookies
          </button>
        </div>
      </div>

      <div className="xp-foot__row">
        <p>© {new Date().getFullYear()} Qubelia. Todos los derechos reservados.</p>
        <p>NIF: 30865688X</p>
        <Clock />
      </div>

      <Rise as="p" by="char" step={0.045} className="xp-foot__mark xp-d" text="Qubelia" />
    </footer>
  );
}
