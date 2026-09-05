/**
 * MetricSpark — micro-gráfico SVG que acompaña a la métrica de un caso.
 *
 * No es un gráfico de datos: es un acento visual de dibujo técnico que da
 * peso a la cifra que ya está escrita en texto. Sin ejes, sin etiquetas y
 * sin animación. Trazos de 1px, pista en gris de línea y un único elemento
 * en el acento azul.
 *
 * Server Component. Los SVG van marcados como decorativos (aria-hidden)
 * porque el dato siempre aparece en texto junto al gráfico.
 */

const LINE = "#E4E6EA";
const LINE_STRONG = "#C9CCD3";
const ACCENT = "#2C4BC4";

/* Lienzo fijo. El SVG se estira en ancho (preserveAspectRatio="none") para
   ocupar la tarjeta, pero los trazos conservan su grosor real gracias a
   vector-effect="non-scaling-stroke". */
const W = 240;
const H = 46;
const BASE_Y = 41; // línea de apoyo común a los tres tipos
const TOP_Y = 6; // techo del área de dibujo
const SPAN = BASE_Y - TOP_Y;

export type MetricSparkKind = "bars" | "trend" | "share";

export type MetricSparkProps = {
  /** Familia de dibujo: barras, línea de tendencia o barra de proporción. */
  kind: MetricSparkKind;
  /** Intensidad del dato, 0-100. Regula la amplitud del dibujo. */
  value: number;
  /** Sentido de la serie: "down" para reducciones. Ignorado en "share". */
  direction?: "up" | "down";
  className?: string;
};

/** Normaliza 0-100 a 0-1 acotado. */
function unit(value: number): number {
  return Math.min(1, Math.max(0, value / 100));
}

/* ── bars ─────────────────────────────────────────────────────────
   Siete barras verticales de altura progresiva. La última va en acento;
   con direction="down" la serie desciende y el acento cae en la más baja. */

const BAR_COUNT = 7;
const BAR_W = 16;
const BAR_GAP = (W - BAR_COUNT * BAR_W) / (BAR_COUNT - 1);
const BAR_MIN_H = 5;

function Bars({ value, direction }: { value: number; direction: "up" | "down" }) {
  const amplitude = 0.4 + 0.6 * unit(value);

  return (
    <g>
      {Array.from({ length: BAR_COUNT }, (_, i) => {
        const step = i / (BAR_COUNT - 1);
        const t = direction === "down" ? 1 - step : step;
        const ratio = 1 - amplitude + amplitude * Math.pow(t, 1.35);
        const h = BAR_MIN_H + (SPAN - BAR_MIN_H) * ratio;
        const isLast = i === BAR_COUNT - 1;

        return (
          <rect
            key={i}
            x={(i * (BAR_W + BAR_GAP)).toFixed(2)}
            y={(BASE_Y - h).toFixed(2)}
            width={BAR_W}
            height={h.toFixed(2)}
            fill={isLast ? ACCENT : LINE}
          />
        );
      })}
    </g>
  );
}

/* ── trend ────────────────────────────────────────────────────────
   Polilínea de 1,5px en acento con un punto en el extremo y una cota
   vertical hasta la base. El perfil es fijo: mismo dibujo en cada render. */

const TREND_PROFILE = [0.12, 0.24, 0.19, 0.42, 0.56, 0.75, 1];

function Trend({ value, direction }: { value: number; direction: "up" | "down" }) {
  const amplitude = 0.35 + 0.65 * unit(value);
  const n = TREND_PROFILE.length;

  const points = TREND_PROFILE.map((p, i) => {
    const level = direction === "down" ? TREND_PROFILE[n - 1 - i] : p;
    const x = 2 + (i * (W - 4)) / (n - 1);
    const y = BASE_Y - SPAN * level * amplitude;
    return [x, y] as [number, number];
  });

  const d = points
    .map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(2)},${y.toFixed(2)}`)
    .join(" ");
  const [endX, endY] = points[n - 1];

  return (
    <g>
      {/* Cota vertical del extremo hasta la base */}
      <line
        x1={endX.toFixed(2)}
        y1={endY.toFixed(2)}
        x2={endX.toFixed(2)}
        y2={BASE_Y}
        stroke={LINE}
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d={d}
        fill="none"
        stroke={ACCENT}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
      <circle cx={endX.toFixed(2)} cy={endY.toFixed(2)} r="2.75" fill={ACCENT} />
    </g>
  );
}

/* ── share ────────────────────────────────────────────────────────
   Barra de proporción: pista en gris de línea, porción cubierta en acento
   y una marca de cota vertical en el borde de la porción. */

const SHARE_H = 8;
const SHARE_Y = BASE_Y - SHARE_H;

function Share({ value }: { value: number }) {
  const ratio = unit(value);
  const fillW = Math.max(2, W * ratio);
  const edge = Math.min(fillW, W - 0.5);

  return (
    <g>
      <rect x="0" y={SHARE_Y} width={W} height={SHARE_H} fill={LINE} />
      <rect x="0" y={SHARE_Y} width={fillW.toFixed(2)} height={SHARE_H} fill={ACCENT} />
      <line
        x1={edge.toFixed(2)}
        y1={SHARE_Y - 12}
        x2={edge.toFixed(2)}
        y2={SHARE_Y - 3}
        stroke={LINE_STRONG}
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />
    </g>
  );
}

export default function MetricSpark({
  kind,
  value,
  direction = "up",
  className,
}: MetricSparkProps) {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      className={`block h-[46px] w-full${className ? ` ${className}` : ""}`}
    >
      {/* Línea de apoyo: alinea los tres tipos sobre la misma base */}
      <line
        x1="0"
        y1={BASE_Y + 0.5}
        x2={W}
        y2={BASE_Y + 0.5}
        stroke={LINE_STRONG}
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />

      {kind === "bars" ? <Bars value={value} direction={direction} /> : null}
      {kind === "trend" ? <Trend value={value} direction={direction} /> : null}
      {kind === "share" ? <Share value={value} /> : null}
    </svg>
  );
}
