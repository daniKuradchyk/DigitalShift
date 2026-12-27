"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import ThemeToggle from "@/components/experience/ThemeToggle";
import { NavShell } from "@/components/experience/motion";

type NavItem = { label: string; home?: string; inner?: string; href?: string };

const NAV: NavItem[] = [
  { label: "Servicios", home: "#servicios", inner: "/servicios" },
  { label: "Proyectos", home: "#resultados", inner: "/casos" },
  { label: "Método", home: "#metodologia", inner: "/#metodologia" },
  { label: "Blog", href: "/blog" },
  { label: "Labs", href: "/labs" },
  { label: "Academia", href: "/academia" },
  { label: "Empleo", href: "/trabaja-con-nosotros" },
];

/* Páginas con portada a pantalla completa: la cabecera va encima, sin fondo. */
const FULL_BLEED = /^\/$|^\/academia$|^\/area\/sevilla$|^\/sobre-qubelia$|^\/trabaja-con-nosotros$|^\/servicios\/./;

const hrefOf = (item: NavItem, isHome: boolean) => item.href ?? (isHome ? item.home! : item.inner!);

/* Id fijo: solo hay una cabecera por página y useId se desincroniza entre
   servidor y cliente en las rutas dinámicas (p. ej. /buscar). */
const MENU_ID = "menu-principal";

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  // Dentro de la misma página no navega Next: el 16.5, si cree que ya está en el sitio, no se mueve y deja el # pendiente para la página siguiente.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest<HTMLAnchorElement>("a[href]");
      if (!link || link.target || location.pathname !== pathname || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const here = location.href.split("#")[0];
      const section = link.href.startsWith(`${here}#`);
      // En /buscar, un enlace sin su ?q= sí cambia la página.
      if (!section && link.href !== (pathname === "/buscar" ? here : here.split("?")[0])) return;
      e.preventDefault();
      // Next se entera por el historial: así «atrás» vuelve a la página que toca y, si había otra cargando, se queda en esta.
      if (section) {
        const state = history.state; // El salto lo borra, y sin él Next se iría a la que estaba cargando.
        location.assign(link.href);
        history.replaceState(state, "", link.href);
        history.replaceState(null, "", link.href);
      } else {
        history[link.href === location.href ? "replaceState" : "pushState"](null, "", link.href);
        scrollTo({ top: 0, behavior: "instant" });
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [pathname]);

  // Con el menú abierto la página de detrás no se desplaza y Escape lo cierra.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    // Lo que queda detrás del menú no debe recibir foco ni leerse.
    const behind = Array.from(document.querySelectorAll<HTMLElement>("main, footer"));
    behind.forEach((el) => el.setAttribute("inert", ""));
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    // Si la ventana crece hasta el ancho de escritorio, el menú deja de tener sentido.
    const wide = window.matchMedia("(min-width: 62.0625rem)");
    const onWide = () => wide.matches && setOpen(false);
    wide.addEventListener("change", onWide);
    return () => {
      root.style.overflow = previous;
      behind.forEach((el) => el.removeAttribute("inert"));
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
      // Si el foco estaba dentro del menú, vuelve al botón que lo abrió.
      if (menu.current?.contains(document.activeElement)) menuButton.current?.focus();
    };
  }, [open]);

  const contact = isHome ? "#contacto" : "/#contacto";

  return (
    <>
      <NavShell overlay={FULL_BLEED.test(pathname)} pinned={open}>
        <Link href="/" className="xp-nav__brand" aria-label="Qubelia, inicio">
          <Image src="/brand/logo-qubelia-512.png" width={200} height={63} alt="" className="xp-logo xp-logo--dia" priority />
          <Image src="/brand/logo-qubelia-512-dark.png" width={200} height={63} alt="" className="xp-logo xp-logo--noche" loading="eager" />
        </Link>

        <nav aria-label="Principal" className="xp-nav__links">
          {NAV.map((item) => (
            <Link key={item.label} href={hrefOf(item, isHome)}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="xp-nav__tools">
          <ThemeToggle />
          <a href={contact} className="xp-nav__cta">
            Contacto
          </a>
          <button
            ref={menuButton}
            type="button"
            className="xp-nav__menu"
            aria-expanded={open}
            aria-controls={MENU_ID}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Cerrar" : "Menú"}
          </button>
        </div>
      </NavShell>

      <div ref={menu} id={MENU_ID} className="xp-menu" data-open={open ? "" : undefined} aria-hidden={!open} inert={!open}>
        <nav aria-label="Menú">
          {NAV.map((item, i) => (
            <Link
              key={item.label}
              href={hrefOf(item, isHome)}
              className="xp-d"
              style={{ transitionDelay: `${0.06 + i * 0.05}s` }}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={contact}
            className="xp-d"
            style={{ transitionDelay: `${0.06 + NAV.length * 0.05}s` }}
            onClick={() => setOpen(false)}
          >
            Contacto
          </a>
        </nav>
        <p className="xp-menu__foot">Software a medida · Sevilla</p>
      </div>
    </>
  );
}
