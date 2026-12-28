/**
 * Mapa de España hecho con cubos, para «Dónde trabajamos»: Andalucía en azul y Sevilla, la base de Qubelia, levantada.
 * Cada casilla son unos 45 km; las islas van en su sitio de siempre en los mapas. Toma los colores del tema.
 * Server Component.
 */

/* # España · a Andalucía · S Sevilla */
const ROWS = [
  ".##############",
  "#################",
  ".####################",
  ".#######################",
  "......#################",
  ".....################",
  ".....###############",
  ".....##############",
  ".....#############.......#",
  "....#############......##",
  "....#############",
  "....##############..#",
  "....####aaaaa####",
  "....aaaaaaaaa####",
  "...aaaaaaaaaaa##",
  "....aaSaaaaaaaa..........#",
  ".....aaaaaaaaa..#.......#",
  "......aaa.........##",
  ".......a........#....#",
];

const STEP = 14;
const GAP = 1.5;
const TOP = 9;
const SIDE = 3.5;
const LIFT = 34;

/** Una línea por cada grupo de casillas seguidas de ese tipo, a `dy` del borde de arriba. Las juntas son los huecos de la línea discontinua. */
const lines = (kind: "#" | "a", dy: number) =>
  ROWS.flatMap((row, y) =>
    [...row.matchAll(new RegExp(`${kind}+`, "g"))].map(
      (run) => `M${run.index * STEP},${y * STEP + dy}h${run[0].length * STEP - GAP}`,
    ),
  ).join("");

const sevilla = { x: 6 * STEP, y: 15 * STEP };
const width = 26 * STEP;
const height = ROWS.length * STEP;

export default function SpainMap({ className }: { className?: string }) {
  return (
    <svg
      viewBox={`-2 -2 ${width + 4} ${height + 4}`}
      role="img"
      aria-label="Mapa de España hecho con cubos: Andalucía en azul y Sevilla, la base de Qubelia, levantada."
      className={className}
    >
      {/* La cara y el canto de los cubos. Con líneas y no con un <pattern>: Safari pinta rayas en las juntas del relleno */}
      <g fill="none" strokeDasharray={`${STEP - GAP} ${GAP}`}>
        <path d={lines("#", TOP / 2)} stroke="var(--line)" strokeWidth={TOP} />
        <path d={lines("#", TOP + SIDE / 2)} stroke="var(--line-strong)" strokeWidth={SIDE} />
        <path d={lines("a", TOP / 2)} stroke="var(--brand)" strokeOpacity="0.45" strokeWidth={TOP} />
        <path d={lines("a", TOP + SIDE / 2)} stroke="var(--brand)" strokeOpacity="0.75" strokeWidth={SIDE} />
      </g>

      {/* Sevilla: el mismo cubo, más alto */}
      <g transform={`translate(${sevilla.x} ${sevilla.y})`}>
        <rect y={TOP - LIFT} width={STEP - GAP} height={LIFT + SIDE} fill="var(--brand)" />
        <rect y={TOP - LIFT} width={STEP - GAP} height={LIFT + SIDE} fill="var(--ink)" fillOpacity="0.35" />
        <rect y={-LIFT} width={STEP - GAP} height={TOP} fill="var(--brand)" />
        <path d={`M-29,${TOP / 2 - LIFT}h26`} stroke="var(--ink)" />
        <text x={-33} y={TOP - LIFT} textAnchor="end" fontSize="14" fontWeight={600} fill="var(--ink)">
          Sevilla
        </text>
      </g>
    </svg>
  );
}
