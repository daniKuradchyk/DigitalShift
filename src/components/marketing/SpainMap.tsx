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
const TOP = 9;
const SIDE = 3.5;
const LIFT = 34;

/** Un trazado con las casillas seguidas de cada fila que son de ese tipo. */
const region = (kind: "#" | "a") =>
  ROWS.flatMap((row, y) =>
    [...row.matchAll(new RegExp(`${kind}+`, "g"))].map(
      (run) => `M${run.index * STEP},${y * STEP}h${run[0].length * STEP}v${STEP}h-${run[0].length * STEP}z`,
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
      <defs>
        <pattern id="map-es" width={STEP} height={STEP} patternUnits="userSpaceOnUse">
          <rect width={STEP - 1.5} height={TOP} fill="var(--line)" />
          <rect y={TOP} width={STEP - 1.5} height={SIDE} fill="var(--line-strong)" />
        </pattern>
        <pattern id="map-and" width={STEP} height={STEP} patternUnits="userSpaceOnUse">
          <rect width={STEP - 1.5} height={TOP} fill="var(--brand)" fillOpacity="0.45" />
          <rect y={TOP} width={STEP - 1.5} height={SIDE} fill="var(--brand)" fillOpacity="0.75" />
        </pattern>
      </defs>
      <path d={region("#")} fill="url(#map-es)" />
      <path d={region("a")} fill="url(#map-and)" />

      {/* Sevilla: el mismo cubo, más alto */}
      <g transform={`translate(${sevilla.x} ${sevilla.y})`}>
        <rect y={TOP - LIFT} width={STEP - 1.5} height={LIFT + SIDE} fill="var(--brand)" />
        <rect y={TOP - LIFT} width={STEP - 1.5} height={LIFT + SIDE} fill="var(--ink)" fillOpacity="0.35" />
        <rect y={-LIFT} width={STEP - 1.5} height={TOP} fill="var(--brand)" />
        <path d={`M-29,${TOP / 2 - LIFT}h26`} stroke="var(--ink)" />
        <text x={-33} y={TOP - LIFT} textAnchor="end" fontSize="14" fontWeight={600} fill="var(--ink)">
          Sevilla
        </text>
      </g>
    </svg>
  );
}
