/**
 * Diagrama axonométrico del sistema — Server Component, SVG generado en código.
 *
 * Lenguaje visual: dibujo técnico, no render. Proyección isométrica plana,
 * trazos de 1px, superficies en gris muy claro y un único acento azul. Sin
 * degradados, sin brillos y sin sombras: lo que da profundidad es la geometría.
 */

const LINE = "#E4E6EA";
const LINE_STRONG = "#C9CCD3";
const SURFACE = "#FFFFFF";
const PANEL = "#F5F6F8";
const PANEL_DEEP = "#EAECEF";
const ACCENT = "#2C4BC4";
const ACCENT_SOFT = "#DCE4FD";
const INK_FAINT = "#9DA0A6";

/* Proyección isométrica: (x,y) del plano y altura z -> (px,py) de pantalla. */
const ISO_X = 0.866;
const ISO_Y = 0.5;
function iso(x: number, y: number, z = 0): [number, number] {
  return [(x - y) * ISO_X, (x + y) * ISO_Y - z];
}
function poly(pts: Array<[number, number]>) {
  return pts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ") + " Z";
}

/** Losa isométrica con canto. */
function Slab({
  x, y, s, h, accent = false,
}: { x: number; y: number; s: number; h: number; accent?: boolean }) {
  const top: Array<[number, number]> = [iso(x, y), iso(x + s, y), iso(x + s, y + s), iso(x, y + s)];
  const left: Array<[number, number]> = [iso(x, y + s), iso(x + s, y + s), iso(x + s, y + s, -h), iso(x, y + s, -h)];
  const right: Array<[number, number]> = [iso(x + s, y), iso(x + s, y + s), iso(x + s, y + s, -h), iso(x + s, y, -h)];
  return (
    <g>
      <path d={poly(left)} fill={accent ? ACCENT : PANEL} stroke={accent ? ACCENT : LINE_STRONG} strokeWidth="1" />
      <path d={poly(right)} fill={accent ? "#25409F" : PANEL_DEEP} stroke={accent ? ACCENT : LINE_STRONG} strokeWidth="1" />
      <path d={poly(top)} fill={accent ? ACCENT_SOFT : SURFACE} stroke={accent ? ACCENT : LINE_STRONG} strokeWidth="1" />
    </g>
  );
}

/** Conexión ortogonal entre el centro de dos módulos, con nodo en el destino. */
function Link({ from, to, accent = false }: { from: [number, number]; to: [number, number]; accent?: boolean }) {
  const a = iso(from[0], from[1]);
  const bend = iso(to[0], from[1]);
  const b = iso(to[0], to[1]);
  return (
    <g>
      <path
        d={`M${a[0].toFixed(1)},${a[1].toFixed(1)} L${bend[0].toFixed(1)},${bend[1].toFixed(1)} L${b[0].toFixed(1)},${b[1].toFixed(1)}`}
        fill="none"
        stroke={accent ? ACCENT : LINE_STRONG}
        strokeWidth={accent ? 1.5 : 1}
        strokeLinejoin="round"
      />
      <circle cx={b[0]} cy={b[1]} r="2.5" fill={accent ? ACCENT : INK_FAINT} />
    </g>
  );
}

/* Módulos periféricos: los sistemas que ya existen en la empresa. */
const MODULES = [
  { x: 6,   y: 6,   label: "ERP",     accent: false },
  { x: 118, y: 6,   label: "CRM",     accent: true  },
  { x: 6,   y: 118, label: "Web",     accent: false },
  { x: 118, y: 118, label: "Almacén", accent: false },
] as const;

const SIZE = 36;
const CORE = { x: 62, y: 62, s: 40, h: 20 };

export default function HeroSystemDiagram({ className }: { className?: string }) {
  const grid: React.ReactElement[] = [];
  for (let i = 0; i <= 8; i++) {
    const a = iso(i * 20, 0);
    const b = iso(i * 20, 160);
    const c = iso(0, i * 20);
    const d = iso(160, i * 20);
    grid.push(
      <path key={`gx${i}`} d={`M${a[0]},${a[1]} L${b[0]},${b[1]}`} stroke={LINE} strokeWidth="1" />,
      <path key={`gy${i}`} d={`M${c[0]},${c[1]} L${d[0]},${d[1]}`} stroke={LINE} strokeWidth="1" />
    );
  }

  const coreCenter: [number, number] = [CORE.x + CORE.s / 2, CORE.y + CORE.s / 2];

  return (
    <svg
      viewBox="-146 -14 292 188"
      role="img"
      aria-label="Diagrama de una plataforma a medida: los sistemas de la empresa —ERP, CRM, web y almacén— conectados a una misma base técnica."
      className={className}
    >
      <g>{grid}</g>

      {MODULES.map((m) => (
        <Link
          key={`l-${m.label}`}
          from={[m.x + SIZE / 2, m.y + SIZE / 2]}
          to={coreCenter}
          accent={m.accent}
        />
      ))}

      {/* Orden de pintado por profundidad isométrica (x+y): lo más cercano
          al observador se dibuja al final para que no quede tapado. */}
      {[
        ...MODULES.map((m) => ({
          key: m.label,
          depth: m.x + m.y + SIZE,
          node: (
            <g key={m.label}>
              <Slab x={m.x} y={m.y} s={SIZE} h={9} />
              {(() => {
                // Los módulos en primer plano llevan la etiqueta debajo:
                // encima chocaría con el núcleo.
                const enPrimerPlano = m.x + m.y > CORE.x + CORE.y;
                const [lx, ly] = iso(
                  m.x + SIZE / 2,
                  m.y + SIZE / 2,
                  enPrimerPlano ? -16 : 22
                );
                return (
                  <text
                    x={lx}
                    y={ly}
                    textAnchor="middle"
                    fontSize="8.5"
                    fontFamily="inherit"
                    fill={INK_FAINT}
                    letterSpacing="0.8"
                  >
                    {m.label.toUpperCase()}
                  </text>
                );
              })()}
            </g>
          ),
        })),
        {
          key: "core",
          depth: CORE.x + CORE.y + CORE.s,
          node: <Slab key="core" x={CORE.x} y={CORE.y} s={CORE.s} h={CORE.h} accent />,
        },
      ]
        .sort((a, b) => a.depth - b.depth)
        .map((d) => d.node)}

    </svg>
  );
}
