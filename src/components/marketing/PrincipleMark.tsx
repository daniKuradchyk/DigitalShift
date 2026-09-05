/**
 * Marcas geométricas de los principios — Server Component, SVG generado en código.
 *
 * Sustituyen a los iconos genéricos de la franja de confianza por cuatro señales
 * de dibujo técnico: una pila acotada, una línea de control con verificaciones,
 * un marco de registro del que sale la pieza y una retícula de módulos. Trazo de
 * 1px, superficies en blanco y gris muy claro, cero color: la lectura la da la
 * geometría, nunca la luz. El viewBox es de 48 unidades y el componente se
 * renderiza a 48 px, de modo que 1 unidad = 1 píxel y el trazo no se difumina.
 */

const LINE = "#E4E6EA";
const LINE_STRONG = "#C9CCD3";
const SURFACE = "#FFFFFF";
const PANEL = "#F5F6F8";
const INK = "#101014";

export type PrincipleMarkKind = "stack" | "control" | "propiedad" | "modulos";

const LABELS: Record<PrincipleMarkKind, string> = {
  stack: "Tres capas apiladas sobre una base, con su línea de cota.",
  control: "Línea de control con tres puntos de verificación, el último cerrado.",
  propiedad: "Marco de registro del que sale la pieza hacia fuera.",
  modulos: "Retícula de nueve módulos con la pieza central sustituible.",
};

/* ── 01 · Pila acotada — stack estable ──────────────────────────── */

const STACK_PLATES = [10, 21, 32];

function StackMark() {
  return (
    <>
      {/* Línea de cota a la izquierda */}
      <g stroke={LINE_STRONG} strokeWidth="1" fill="none">
        <path d="M7,10 L7,40" />
        <path d="M4,10 L10,10" />
        <path d="M4,40 L10,40" />
      </g>

      {STACK_PLATES.map((y, i) => (
        <g key={y}>
          <rect
            x={15}
            y={y}
            width={26}
            height={8}
            fill={i === STACK_PLATES.length - 1 ? PANEL : SURFACE}
            stroke={LINE_STRONG}
            strokeWidth="1"
          />
          <rect x={19} y={y + 3} width={10} height={2} fill={LINE} />
        </g>
      ))}
    </>
  );
}

/* ── 02 · Línea de control — criterio de producción ─────────────── */

const CONTROL_NODES = [13, 24, 35];
const CONTROL_TICKS = [6, 12, 18, 24, 30, 36, 42];

function ControlMark() {
  return (
    <>
      {/* Guías superiores */}
      <path d="M6,12 L42,12" stroke={LINE} strokeWidth="1" fill="none" />
      {CONTROL_NODES.map((cx) => (
        <path key={`d${cx}`} d={`M${cx},12 L${cx},20`} stroke={LINE} strokeWidth="1" fill="none" />
      ))}

      {/* Eje con topes */}
      <g stroke={LINE_STRONG} strokeWidth="1" fill="none">
        <path d="M6,24 L42,24" />
        <path d="M6,20 L6,28" />
        <path d="M42,20 L42,28" />
      </g>

      {CONTROL_NODES.map((cx, i) => (
        <rect
          key={cx}
          x={cx - 4}
          y={20}
          width={8}
          height={8}
          fill={i === CONTROL_NODES.length - 1 ? INK : SURFACE}
          stroke={i === CONTROL_NODES.length - 1 ? INK : LINE_STRONG}
          strokeWidth="1"
        />
      ))}

      {/* Regla inferior */}
      <path d="M6,38 L42,38" stroke={LINE} strokeWidth="1" fill="none" />
      {CONTROL_TICKS.map((x) => (
        <path key={`t${x}`} d={`M${x},35 L${x},38`} stroke={LINE} strokeWidth="1" fill="none" />
      ))}
    </>
  );
}

/* ── 03 · Marco de registro — sin dependencia ───────────────────── */

const CORNERS = [
  "M8,15 L8,8 L15,8",
  "M33,8 L40,8 L40,15",
  "M8,33 L8,40 L15,40",
  "M40,33 L40,40 L33,40",
];

function PropiedadMark() {
  return (
    <>
      {CORNERS.map((d) => (
        <path key={d} d={d} stroke={LINE_STRONG} strokeWidth="1" fill="none" />
      ))}

      <rect x={15} y={15} width={14} height={14} fill={SURFACE} stroke={LINE_STRONG} strokeWidth="1" />
      <rect x={18} y={19} width={8} height={2} fill={LINE} />
      <rect x={18} y={24} width={5} height={2} fill={LINE} />

      {/* La pieza sale del marco */}
      <g stroke={LINE_STRONG} strokeWidth="1" fill="none">
        <path d="M31,22 L44,22" />
        <path d="M40,19 L44,22 L40,25" />
      </g>
    </>
  );
}

/* ── 04 · Retícula de módulos — base mantenible ─────────────────── */

const GRID_POS = [8, 21, 34];

function ModulosMark() {
  return (
    <>
      {/* Cota de un módulo */}
      <g stroke={LINE_STRONG} strokeWidth="1" fill="none">
        <path d="M8,5 L18,5" />
        <path d="M8,3 L8,7" />
        <path d="M18,3 L18,7" />
      </g>

      {GRID_POS.map((y) =>
        GRID_POS.map((x) => (
          <rect
            key={`${x}-${y}`}
            x={x}
            y={y + 2}
            width={10}
            height={10}
            fill={x === 21 && y === 21 ? PANEL : SURFACE}
            stroke={LINE_STRONG}
            strokeWidth="1"
          />
        ))
      )}

      {/* Módulo central: la pieza que se sustituye sin tocar el resto */}
      <rect x={24} y={26} width={4} height={4} fill={INK} />
    </>
  );
}

export default function PrincipleMark({
  kind,
  className,
}: {
  kind: PrincipleMarkKind;
  className?: string;
}) {
  const mark =
    kind === "stack" ? <StackMark /> :
    kind === "control" ? <ControlMark /> :
    kind === "propiedad" ? <PropiedadMark /> :
    <ModulosMark />;

  return (
    <svg viewBox="0 0 48 48" role="img" aria-label={LABELS[kind]} className={className}>
      {mark}
    </svg>
  );
}
