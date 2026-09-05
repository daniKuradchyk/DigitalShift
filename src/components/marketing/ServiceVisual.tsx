import type { ServiceSlug } from "@/content/services";

/**
 * Ilustraciones vectoriales por servicio. Generadas en código: nítidas a
 * cualquier densidad, 0 bytes de red y siempre alineadas con la paleta.
 * Server Component — composición plana y estática, sin animación.
 */

type Props = {
  slug: ServiceSlug;
  /** "R,G,B" del acento del servicio. */
  accentRgb: string;
  className?: string;
};

const INK = "#101014";
const INK_SOFT = "#3D4046";
const INK_MUTED = "#63666D";
const INK_FAINT = "#9DA0A6";
const LINE = "#E4E6EA";
const LINE_STRONG = "#C9CCD3";
const SURFACE = "#FFFFFF";
const PANEL = "#F5F6F8";

/* Lámina técnica común: todas las ilustraciones comparten viewBox 320×240. */

/**
 * Retícula de fondo a sangre. Va en la plancha, no dentro del dibujo: así
 * cubre TODA la lámina aunque el panel sea más alto que el dibujo, y las
 * celdas salen siempre cuadradas (24px reales) en lugar de deformarse.
 * Sólo líneas de 1px, sin degradados ni sombras.
 */
function SheetBackdrop({ id }: { id: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      <defs>
        <pattern id={id} width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0V24" fill="none" stroke={LINE} strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/* ── Software a medida — capas apiladas ─────────────────────────── */

const SOFTWARE_LAYERS = [
  { y: 28, index: "01", label: "interfaz — pantallas del equipo" },
  { y: 92, index: "02", label: "reglas de negocio — tu proceso" },
  { y: 156, index: "03", label: "datos — una sola fuente de verdad" },
] as const;

function SoftwareVisual({ accent }: { accent: string }) {
  return (
    <svg
      viewBox="0 0 320 240"
      role="img"
      aria-label="Arquitectura por capas de un software a medida"
      className="h-full w-full"
    >

      {SOFTWARE_LAYERS.map(({ y, index, label }, i) => (
        <g key={label}>
          {i < SOFTWARE_LAYERS.length - 1 ? (
            <line x1={164} y1={y + 44} x2={164} y2={y + 64} stroke={LINE_STRONG} strokeWidth="1" />
          ) : null}
          <text x={34} y={y + 27} textAnchor="end" fontSize="11" fill={INK_FAINT}>
            {index}
          </text>
          <rect x={44} y={y} width={240} height={44} rx="2" fill={SURFACE} stroke={LINE} strokeWidth="1" />
          {/* Un único acento por composición: la capa de datos, que es la base. */}
          <rect
            x={44}
            y={y}
            width={3}
            height={44}
            fill={i === SOFTWARE_LAYERS.length - 1 ? accent : LINE_STRONG}
          />
          <text x={60} y={y + 27} fontSize="10" fill={INK_SOFT}>
            {label}
          </text>
          <rect x={246} y={y + 19} width={26} height={6} rx="1" fill={LINE} />
        </g>
      ))}

      <line x1={44} y1={214} x2={284} y2={214} stroke={LINE} strokeWidth="1" />
      <text x={44} y={228} fontSize="7.5" fontWeight="600" letterSpacing="1.4" fill={INK_MUTED}>
        UNA SOLA BASE · TRES CAPAS
      </text>
    </svg>
  );
}

/* ── Web a medida — wireframe + métricas ────────────────────────── */

const WEB_METRICS = [
  { x: 32, value: "98" },
  { x: 124, value: "100" },
  { x: 216, value: "96" },
] as const;

function WebVisual({ accent }: { accent: string }) {
  return (
    <svg
      viewBox="0 0 320 240"
      role="img"
      aria-label="Web a medida con métricas de rendimiento altas"
      className="h-full w-full"
    >

      {/* Estructura de la página */}
      <rect x={32} y={20} width={256} height={132} rx="2" fill={SURFACE} stroke={LINE} strokeWidth="1" />
      <line x1={32} y1={48} x2={288} y2={48} stroke={LINE} strokeWidth="1" />
      <rect x={44} y={27} width={112} height={13} rx="1" fill={PANEL} />
      <text x={51} y={36.5} fontSize="8" fill={INK_MUTED}>
        qubelia.es
      </text>

      <rect x={44} y={64} width={124} height={11} rx="1" fill={INK} />
      <rect x={44} y={85} width={92} height={7} rx="1" fill={LINE} />
      <rect x={44} y={99} width={66} height={7} rx="1" fill={LINE} />
      <rect x={44} y={116} width={64} height={16} rx="2" fill={accent} />

      <rect x={196} y={64} width={80} height={68} rx="2" fill={PANEL} stroke={LINE} strokeWidth="1" />
      <rect x={206} y={78} width={46} height={6} rx="1" fill={LINE_STRONG} />
      <rect x={206} y={92} width={62} height={5} rx="1" fill={LINE} />
      <rect x={206} y={103} width={52} height={5} rx="1" fill={LINE} />
      <rect x={206} y={114} width={38} height={5} rx="1" fill={LINE} />

      {/* Métricas */}
      <line x1={32} y1={176} x2={288} y2={176} stroke={LINE} strokeWidth="1" />
      <rect x={32} y={190} width={18} height={2} fill={accent} />
      <text x={58} y={194} fontSize="7.5" fontWeight="600" letterSpacing="1.4" fill={INK_MUTED}>
        CORE WEB VITALS
      </text>
      {WEB_METRICS.map(({ x, value }) => (
        <text key={value} x={x} y={228} fontSize="32" fontWeight="600" letterSpacing="-1.2" fill={INK}>
          {value}
        </text>
      ))}
    </svg>
  );
}

/* ── Automatización — nodos y flujo ─────────────────────────────── */

const AUTOMATION_EDGES = [
  "M90,56 C124,56 132,114 142,114",
  "M90,114 L142,114",
  "M90,172 C124,172 132,114 142,114",
  "M186,114 C214,114 224,72 250,72",
  "M186,114 C214,114 224,156 250,156",
];

const AUTOMATION_NODES = [
  { x: 62, y: 56, label: "ERP" },
  { x: 62, y: 114, label: "Form" },
  { x: 62, y: 172, label: "Email" },
  { x: 278, y: 72, label: "CRM" },
  { x: 278, y: 156, label: "Panel" },
] as const;

function AutomationVisual({ accent }: { accent: string }) {
  return (
    <svg
      viewBox="0 0 320 240"
      role="img"
      aria-label="Flujos automáticos conectando sistemas de la empresa"
      className="h-full w-full"
    >

      {AUTOMATION_EDGES.map((d) => (
        <path key={d} d={d} fill="none" stroke={LINE_STRONG} strokeWidth="1" />
      ))}

      {AUTOMATION_NODES.map(({ x, y, label }) => (
        <g key={label}>
          <rect x={x - 28} y={y - 14} width={56} height={28} rx="2" fill={SURFACE} stroke={LINE} strokeWidth="1" />
          <text x={x} y={y + 4} textAnchor="middle" fontSize="10" fill={INK_SOFT}>
            {label}
          </text>
        </g>
      ))}

      {/* Hub central */}
      <rect x={142} y={96} width={44} height={36} rx="2" fill={accent} />
      <text x={164} y={118} textAnchor="middle" fontSize="10" fontWeight="600" fill="#FFFFFF">
        flujo
      </text>

      <line x1={34} y1={206} x2={286} y2={206} stroke={LINE} strokeWidth="1" />
      <text x={34} y={222} fontSize="7.5" fontWeight="600" letterSpacing="1.4" fill={INK_MUTED}>
        LOGS · ALERTAS · REINTENTOS
      </text>
    </svg>
  );
}

/* ── CRM a medida — tablero por etapas ──────────────────────────── */

const CRM_COLUMNS = [
  { x: 36, label: "ENTRADA", cards: [56, 96, 136] },
  { x: 127, label: "EN CURSO", cards: [56, 96] },
  { x: 218, label: "CERRADO", cards: [56] },
] as const;

function CrmVisual({ accent }: { accent: string }) {
  return (
    <svg
      viewBox="0 0 320 240"
      role="img"
      aria-label="Tablero CRM a medida con etapas del proceso comercial"
      className="h-full w-full"
    >

      {CRM_COLUMNS.map(({ x, label, cards }, ci) => (
        <g key={label}>
          <text x={x} y={34} fontSize="8" fontWeight="600" letterSpacing="1.2" fill={INK_MUTED}>
            {label}
          </text>
          <rect x={x} y={42} width={66} height={152} rx="2" fill={PANEL} stroke={LINE} strokeWidth="1" />
          {cards.map((cy, i) => (
            <g key={cy}>
              <rect x={x + 7} y={cy} width={52} height={32} rx="2" fill={SURFACE} stroke={LINE} strokeWidth="1" />
              {/* Un único acento: la primera tarjeta de la primera etapa. */}
              {i === 0 ? (
                <rect
                  x={x + 7}
                  y={cy}
                  width={2.5}
                  height={32}
                  fill={ci === 0 ? accent : LINE_STRONG}
                />
              ) : null}
              <rect x={x + 15} y={cy + 9} width={30} height={4} rx="1" fill={LINE_STRONG} />
              <rect x={x + 15} y={cy + 19} width={20} height={3} rx="1" fill={LINE} />
            </g>
          ))}
        </g>
      ))}

      <line x1={36} y1={210} x2={284} y2={210} stroke={LINE} strokeWidth="1" />
      <text x={36} y={226} fontSize="7.5" fontWeight="600" letterSpacing="1.2" fill={INK_MUTED}>
        ROLES · PERMISOS · TRAZABILIDAD
      </text>
    </svg>
  );
}

export default function ServiceVisual({ slug, accentRgb, className }: Props) {
  const accent = `rgb(${accentRgb})`;

  const visual =
    slug === "software-a-medida" ? <SoftwareVisual accent={accent} /> :
    slug === "web-a-medida" ? <WebVisual accent={accent} /> :
    slug === "automatizacion-integraciones" ? <AutomationVisual accent={accent} /> :
    <CrmVisual accent={accent} />;

  return (
    <div
      className={`relative overflow-hidden rounded-[4px] border border-[#E4E6EA] bg-[#F5F6F8] ${className ?? ""}`}
    >
      <SheetBackdrop id={`qb-sheet-${slug}`} />
      <div className="relative h-full w-full">{visual}</div>
    </div>
  );
}
