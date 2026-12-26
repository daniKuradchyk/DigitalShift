/**
 * WebBlocks — bloques exclusivos para /servicios/web-a-medida.
 * Tema visual: velocidad y contenido técnico a la vista. Todo Server Component.
 */

/* ────────────────────────────────────────────────────────────────
   STACK SNAPSHOT — bloque tipo "ficha técnica"
   ──────────────────────────────────────────────────────────────── */
export function WebStackSnapshot() {
  const groups: Array<{ label: string; items: string[] }> = [
    {
      label: "Cómo se construye",
      items: [
        "Next.js y React, sin plantilla.",
        "La página llega ya montada al navegador.",
        "Se adapta al móvil, a la tableta y al ordenador.",
      ],
    },
    {
      label: "Velocidad",
      items: [
        "Imágenes ligeras, al tamaño de cada pantalla.",
        "Primero se carga lo que se ve.",
        "Las tipografías se cargan con antelación.",
      ],
    },
    {
      label: "Medición",
      items: [
        "Google Analytics y Tag Manager.",
        "La velocidad se comprueba en cada cambio.",
        "Los errores quedan registrados.",
      ],
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-px border border-line bg-line md:grid-cols-3">
      {groups.map((g, i) => (
        <div
          key={g.label}
          className="animate-fade-up bg-page p-6 sm:p-8"
          style={{ animationDelay: `${i * 70}ms` }}
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">
            {g.label}
          </p>
          <ul className="mt-4 divide-y divide-line">
            {g.items.map((it) => (
              <li
                key={it}
                className="py-2.5 text-sm leading-relaxed text-soft first:pt-0 last:pb-0"
              >
                {it}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/* ────────────────────────────────────────────────────────────────
   SEO TECH CHECKLIST — qué se revisa antes de publicar
   ──────────────────────────────────────────────────────────────── */
export function WebSeoChecklist() {
  const items = [
    "Direcciones limpias, que dicen de qué va la página.",
    "Un solo título principal, y subtítulos que ordenan el texto.",
    "Los datos de tu empresa, tus servicios y tus artículos, en el formato que lee Google.",
    "Un mapa del sitio que se actualiza al publicar.",
    "Un archivo que dice a Google qué puede leer.",
    "Una sola dirección por página, para que Google no vea copias.",
    "Título, texto e imagen propios al compartir en redes.",
    "Imágenes con una descripción de lo que se ve.",
    "Enlaces entre páginas que ayudan a seguir leyendo.",
    "La velocidad, dentro de los límites de Google.",
  ];

  return (
    <ul className="grid grid-cols-1 border-t border-line md:grid-cols-2 md:gap-x-12">
      {items.map((it, i) => (
        <li
          key={it}
          className="flex animate-fade-up gap-4 border-b border-line py-4"
          style={{ animationDelay: `${i * 40}ms` }}
        >
          <span className="mt-0.5 shrink-0 text-[11px] font-medium tabular-nums text-faint">
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="text-sm leading-relaxed text-soft">{it}</span>
        </li>
      ))}
    </ul>
  );
}
