/**
 * Diagrama horizontal del método en 4 fases — Server Component, SVG en código.
 *
 * Lenguaje visual: lámina de plano técnico, no ilustración. Cuatro módulos en
 * proyección oblicua (cabinet) apoyados sobre una línea base acotada, unidos por
 * conectores ortogonales con marca de progreso. Trazos de 1px, dos superficies
 * (blanco y #F5F6F8) y un único acento azul reservado a la última fase.
 * Sin degradados, sin sombras, sin animación: la profundidad es geometría.
 *
 * Se oculta por debajo de sm (el diagrama horizontal no cabe en móvil); la
 * lista de fases de la sección sigue siendo la fuente de verdad accesible.
 */

const LINE = "#E4E6EA";
const LINE_STRONG = "#C9CCD3";
const SURFACE = "#FFFFFF";
const PANEL = "#F5F6F8";
const ACCENT = "#2C4BC4";
const ACCENT_SOFT = "#DCE4FD";
const INK = "#101014";
const INK_MUTED = "#63666D";
const INK_FAINT = "#9DA0A6";

/* Trazo único del sistema: 1px real a cualquier escala del viewBox. */
const HAIRLINE = { strokeWidth: 1, vectorEffect: "non-scaling-stroke" } as const;

/* ─── Geometría de la lámina ────────────────────────────────────────
   viewBox 700 × 222, ajustado al dibujo para que el texto no se quede
   diminuto a 640 px. Cuatro hitos equiespaciados, cara frontal de
   118 × 74 y profundidad oblicua de 8 hacia arriba-derecha.           */
const CENTERS = [76, 256, 436, 616] as const;
const FACE_W = 118;
const FACE_H = 74;
const HALF = FACE_W / 2;
const DEPTH = 8;
const FACE_TOP = 52;
const FACE_BOTTOM = FACE_TOP + FACE_H; // 126
const HEADER_H = 20;
const MID_Y = FACE_TOP + FACE_H / 2; // 89
const BASE_Y = 144;

/* Etiquetas cortas: los mismos títulos de las fases, partidos en dos
   líneas para que quepan bajo cada hito sin invadir el contiguo. */
const PHASES = [
  { step: "01", lines: ["DIAGNÓSTICO", "FUNCIONAL"] },
  { step: "02", lines: ["ALCANCE Y", "ARQUITECTURA"] },
  { step: "03", lines: ["ENTREGA", "ITERATIVA"] },
  { step: "04", lines: ["PRODUCCIÓN Y", "EVOLUCIÓN"] },
] as const;

/* ─── Glifos internos: un esquema técnico por fase ──────────────── */

function PhaseGlyph({ index, x, color }: { index: number; x: number; color: string }) {
  const gx = x + 14; // margen interior de la cara frontal
  const fill = index === 3 ? "none" : PANEL;

  if (index === 0) {
    /* Diagnóstico: cotas de medición sobre una línea de referencia. */
    return (
      <g stroke={color} fill="none" {...HAIRLINE}>
        <path d={`M${gx},84 L${gx},114`} />
        <path d={`M${gx},89 L${gx + 70},89 M${gx + 70},86 L${gx + 70},92`} />
        <path d={`M${gx},99 L${gx + 50},99 M${gx + 50},96 L${gx + 50},102`} />
        <path d={`M${gx},109 L${gx + 34},109 M${gx + 34},106 L${gx + 34},112`} />
      </g>
    );
  }

  if (index === 1) {
    /* Arquitectura: planta de módulos con sus enlaces. */
    return (
      <g stroke={color} {...HAIRLINE}>
        <rect x={gx} y={84} width={26} height={28} fill={SURFACE} />
        <rect x={gx + 36} y={84} width={24} height={12} fill={SURFACE} />
        <rect x={gx + 36} y={100} width={24} height={12} fill={SURFACE} />
        <rect x={gx + 70} y={84} width={20} height={28} fill={SURFACE} />
        <path
          d={`M${gx + 26},98 L${gx + 36},98 M${gx + 60},90 L${gx + 70},90 M${gx + 60},106 L${gx + 70},106`}
          fill="none"
        />
      </g>
    );
  }

  if (index === 2) {
    /* Entrega iterativa: bloques liberados sprint a sprint. */
    return (
      <g stroke={color} {...HAIRLINE}>
        <path d={`M${gx},112 L${gx + 90},112`} fill="none" />
        {[10, 16, 22, 28].map((h, i) => (
          <rect key={h} x={gx + 4 + i * 22} y={112 - h} width={14} height={h} fill={fill} />
        ))}
      </g>
    );
  }

  /* Producción y evolución: ejes y curva escalonada de mejora. */
  return (
    <g stroke={color} {...HAIRLINE}>
      <path d={`M${gx},82 L${gx},112 L${gx + 90},112`} fill="none" />
      <path
        d={`M${gx + 4},106 L${gx + 24},106 L${gx + 24},98 L${gx + 46},98 L${gx + 46},90 L${gx + 68},90 L${gx + 68},84 L${gx + 86},84`}
        fill="none"
        strokeLinejoin="miter"
      />
      <circle cx={gx + 86} cy={84} r="2.5" fill={color} stroke="none" />
    </g>
  );
}

/* ─── Hito: módulo en proyección oblicua + numeral + etiqueta ───── */

function Milestone({ index }: { index: number }) {
  const cx = CENTERS[index];
  const x = cx - HALF;
  const accent = index === 3;
  const edge = accent ? ACCENT : LINE_STRONG;
  const phase = PHASES[index];

  const topFace = `M${x},${FACE_TOP} L${x + DEPTH},${FACE_TOP - DEPTH} L${x + FACE_W + DEPTH},${FACE_TOP - DEPTH} L${x + FACE_W},${FACE_TOP} Z`;
  const sideFace = `M${x + FACE_W},${FACE_TOP} L${x + FACE_W + DEPTH},${FACE_TOP - DEPTH} L${x + FACE_W + DEPTH},${FACE_BOTTOM - DEPTH} L${x + FACE_W},${FACE_BOTTOM} Z`;

  return (
    <g>
      {/* Numeral y guía hasta el módulo */}
      <text
        x={cx}
        y={24}
        textAnchor="middle"
        fontSize="11"
        fontFamily="inherit"
        letterSpacing="1"
        fill={INK_FAINT}
      >
        {phase.step}
      </text>
      <path d={`M${cx},32 L${cx},${FACE_TOP - DEPTH}`} stroke={LINE} fill="none" {...HAIRLINE} />

      {/* Volumen: cara superior, cara lateral y cara frontal */}
      <path d={topFace} fill={SURFACE} stroke={edge} {...HAIRLINE} />
      <path d={sideFace} fill={PANEL} stroke={edge} {...HAIRLINE} />
      <rect x={x} y={FACE_TOP} width={FACE_W} height={FACE_H} fill={SURFACE} stroke="none" />

      {/* Franja de cabecera con el registro de avance (4 casillas) */}
      <rect
        x={x}
        y={FACE_TOP}
        width={FACE_W}
        height={HEADER_H}
        fill={accent ? ACCENT_SOFT : PANEL}
        stroke="none"
      />
      <path
        d={`M${x},${FACE_TOP + HEADER_H} L${x + FACE_W},${FACE_TOP + HEADER_H}`}
        stroke={edge}
        fill="none"
        {...HAIRLINE}
      />
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={i}
          x={x + 12 + i * 10}
          y={FACE_TOP + 7.5}
          width={5}
          height={5}
          fill={i <= index ? (accent ? ACCENT : LINE_STRONG) : "none"}
          stroke={i <= index ? "none" : LINE_STRONG}
          {...HAIRLINE}
        />
      ))}

      <PhaseGlyph index={index} x={x} color={accent ? ACCENT : LINE_STRONG} />

      {/* Perfil de la cara frontal, por encima de rellenos y glifos */}
      <rect x={x} y={FACE_TOP} width={FACE_W} height={FACE_H} fill="none" stroke={edge} {...HAIRLINE} />

      {/* Bajante hasta la línea base y nodo del hito */}
      <path d={`M${cx},${FACE_BOTTOM} L${cx},${BASE_Y}`} stroke={LINE_STRONG} fill="none" {...HAIRLINE} />
      <rect
        x={cx - 2.5}
        y={BASE_Y - 2.5}
        width={5}
        height={5}
        fill={accent ? ACCENT : INK_FAINT}
        stroke="none"
      />

      {/* Etiqueta de la fase */}
      {phase.lines.map((line, i) => (
        <text
          key={line}
          x={cx}
          y={164 + i * 13}
          textAnchor="middle"
          fontSize="10"
          fontFamily="inherit"
          fontWeight="600"
          letterSpacing="1.1"
          fill={accent ? INK : INK_MUTED}
        >
          {line}
        </text>
      ))}
    </g>
  );
}

/* ─── Conector ortogonal con marca de progreso ──────────────────── */

function Connector({ from, to }: { from: number; to: number }) {
  const startX = CENTERS[from] + HALF + DEPTH;
  const endX = CENTERS[to] - HALF;
  const midX = (startX + endX) / 2;

  return (
    <g stroke={LINE_STRONG} fill="none" {...HAIRLINE}>
      <path d={`M${startX},${MID_Y} L${midX - 7},${MID_Y}`} />
      <path d={`M${midX + 7},${MID_Y} L${endX},${MID_Y}`} />
      <path
        d={`M${midX},${MID_Y - 4.5} L${midX + 4.5},${MID_Y} L${midX},${MID_Y + 4.5} L${midX - 4.5},${MID_Y} Z`}
        fill={SURFACE}
      />
    </g>
  );
}

/* ─── Lámina completa ───────────────────────────────────────────── */

export default function MethodFlowDiagram({ className }: { className?: string }) {
  return (
    <div className={`rounded-[4px] border border-[#E4E6EA] bg-white p-4 sm:p-6 lg:p-8 ${className ?? ""}`}>
      <svg
        viewBox="0 0 700 222"
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label="Diagrama del método en cuatro fases sobre una misma línea base: diagnóstico funcional, alcance y arquitectura, entrega iterativa y, como fase final destacada, producción y evolución."
        className="h-auto w-full"
      >
        {/* Línea base acotada: el eje sobre el que se apoyan los cuatro hitos */}
        <g stroke={LINE_STRONG} fill="none" {...HAIRLINE}>
          <path d={`M8,${BASE_Y} L692,${BASE_Y}`} />
          <path d={`M8,${BASE_Y - 4} L8,${BASE_Y + 4}`} />
          <path d={`M692,${BASE_Y - 4} L692,${BASE_Y + 4}`} />
        </g>

        {/* Conectores entre hitos */}
        <Connector from={0} to={1} />
        <Connector from={1} to={2} />
        <Connector from={2} to={3} />

        {/* Hitos */}
        {PHASES.map((phase, i) => (
          <Milestone key={phase.step} index={i} />
        ))}

        {/* Cota inferior: refuerza la lectura de plano técnico */}
        <g stroke={LINE} fill="none" {...HAIRLINE}>
          <path d={`M${CENTERS[0]},198 L${CENTERS[0]},206`} />
          <path d={`M${CENTERS[3]},198 L${CENTERS[3]},206`} />
          <path d={`M${CENTERS[0]},202 L${CENTERS[0] + 240},202`} />
          <path d={`M${CENTERS[3] - 240},202 L${CENTERS[3]},202`} />
        </g>
        <text
          x={(CENTERS[0] + CENTERS[3]) / 2}
          y={205}
          textAnchor="middle"
          fontSize="9"
          fontFamily="inherit"
          letterSpacing="1.4"
          fill={INK_FAINT}
        >
          4 FASES
        </text>
      </svg>
    </div>
  );
}
