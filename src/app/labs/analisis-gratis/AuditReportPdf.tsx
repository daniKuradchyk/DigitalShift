import React from "react";
import { Document, Font, Page, StyleSheet, Text, View, Image } from "@react-pdf/renderer";
import {
  AREA_LABELS,
  AUDIT_AREAS,
  LEVEL_LABELS,
  scoreBucket,
  type AuditReport,
  type AuditScores,
} from "@/lib/labs/audit";
import { CONTACT } from "@/config/contact";

// El corte de palabras que trae la librería sigue las reglas del inglés: mejor no partir ninguna.
Font.registerHyphenationCallback(word => [word]);

type Props = {
  report: AuditReport;
  scores: AuditScores;
  verticalLabel: string;
  goalLabel: string;
  logoSrc?: string;
};

// ── Color palette ─────────────────────────────────────────────────────────────
// Alineada con el sistema corporativo del sitio: tinta casi negra, un único
// acento azul de marca y grises neutros. Los tonos semánticos (verde/ámbar/rojo)
// se mantienen para señalizar estado en las puntuaciones.
const C = {
  navy:      "#101014",
  navyMid:   "#1B1C22",
  navyLight: "#2F3138",
  blue:      "#2C4BC4",
  sky:       "#2C4BC4",
  skyLight:  "#EEF2FE",
  skyDim:    "rgba(44,75,196,0.12)",
  emerald:   "#0F7A4F",
  emeraldLt: "#E3F3EB",
  amber:     "#A8710A",
  amberLt:   "#F8EFDC",
  red:       "#B4232B",
  redLt:     "#F7E4E5",
  violet:    "#5B7FEA",
  violetLt:  "#EEF2FE",
  slate50:   "#F7F8F9",
  slate100:  "#F5F6F8",
  slate200:  "#E4E6EA",
  slate300:  "#C9CCD3",
  slate400:  "#9DA0A6",
  slate500:  "#63666D",
  slate600:  "#4E5158",
  slate700:  "#3D4046",
  slate800:  "#26282D",
  slate900:  "#101014",
  white:     "#ffffff",
};

const LEVEL_COLORS: Record<keyof typeof LEVEL_LABELS, { bg: string; text: string }> = {
  "0-44":   { bg: C.amberLt,   text: C.amber },
  "45-64":  { bg: C.skyLight,  text: C.blue },
  "65-100": { bg: C.emeraldLt, text: C.emerald },
};

// ── Styles ────────────────────────────────────────────────────────────────────
const s = StyleSheet.create({
  page: {
    padding: 0,
    fontSize: 9,
    fontFamily: "Helvetica",
    color: C.slate900,
    backgroundColor: C.slate50,
  },

  // ── Header ──
  header: {
    backgroundColor: C.navy,
    paddingHorizontal: 30,
    paddingTop: 14,
    paddingBottom: 10,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logoImg: {
    width: 110,
    height: 30,
    objectFit: "contain",
    objectPositionX: "left",
    objectPositionY: "center",
  },
  brandText: {
    fontSize: 16,
    fontFamily: "Helvetica-Bold",
    color: C.white,
    letterSpacing: 1,
  },
  brandSub: {
    fontSize: 6.5,
    color: "rgba(255,255,255,0.65)",
    letterSpacing: 2.5,
    marginTop: 2,
    textTransform: "uppercase",
  },
  headerRight: { alignItems: "flex-end" },
  headerDate: { fontSize: 7.5, color: "rgba(255,255,255,0.65)", marginBottom: 2 },
  headerPage: { fontSize: 6.5, color: "rgba(255,255,255,0.65)", letterSpacing: 1.5 },
  accentStripe: {
    flexDirection: "row",
    marginTop: 10,
    gap: 2,
    height: 2.5,
  },
  accentSky:    { flex: 3, backgroundColor: C.sky,     borderRadius: 1 },
  accentViolet: { flex: 1, backgroundColor: C.violet,  borderRadius: 1 },
  accentEmerald:{ flex: 0.5, backgroundColor: C.emerald, borderRadius: 1 },

  // ── Hero strip (Page 1 only) ──
  heroStrip: {
    marginTop: -1, // tapa la línea clara que asomaba bajo la cabecera
    backgroundColor: C.navyMid,
    paddingHorizontal: 30,
    paddingVertical: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "stretch",
    borderBottom: `1px solid ${C.navyLight}`,
  },
  heroLeft: { flex: 1, paddingRight: 20, justifyContent: "center" },
  heroReportBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginBottom: 8,
  },
  heroReportDot: { width: 4, height: 4, borderRadius: 2, backgroundColor: C.sky },
  heroReportLabel: {
    fontSize: 6.5,
    color: "rgba(255,255,255,0.65)",
    textTransform: "uppercase",
    letterSpacing: 2.5,
  },
  heroTitle: {
    fontSize: 19,
    fontFamily: "Helvetica-Bold",
    color: C.white,
    lineHeight: 1.2,
    marginBottom: 10,
  },
  heroPillRow: { flexDirection: "row", gap: 5, flexWrap: "wrap", marginBottom: 12 },
  heroPill: {
    backgroundColor: C.navyLight,
    color: C.skyLight,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 99,
    fontSize: 7,
    fontFamily: "Helvetica-Bold",
  },
  heroMetaRow: { flexDirection: "row", gap: 16 },
  heroMetaItem: { flexDirection: "row", gap: 5, alignItems: "center" },
  heroMetaDot: { width: 3, height: 3, borderRadius: 2, backgroundColor: C.sky },
  heroMetaLabel: { fontSize: 7, color: "rgba(255,255,255,0.65)" },
  heroMetaValue: { fontSize: 7.5, fontFamily: "Helvetica-Bold", color: "rgba(255,255,255,0.90)" },

  heroRight: {
    width: 145,
    backgroundColor: "rgba(0,0,0,0.25)",
    borderRadius: 10,
    padding: 16,
    alignItems: "center",
    justifyContent: "center",
    border: `1px solid ${C.navyLight}`,
  },
  heroScoreLabel: {
    fontSize: 6.5,
    color: "rgba(255,255,255,0.65)",
    textTransform: "uppercase",
    letterSpacing: 2,
    marginBottom: 6,
  },
  heroScore: {
    fontSize: 56,
    fontFamily: "Helvetica-Bold",
    color: C.white,
    textAlign: "center",
    lineHeight: 1,
  },
  heroScoreOf: {
    fontSize: 12,
    color: "rgba(255,255,255,0.65)",
    textAlign: "center",
    marginBottom: 10,
    marginTop: 1,
  },
  heroScoreBarTrack: {
    height: 5,
    backgroundColor: "rgba(255,255,255,0.10)",
    borderRadius: 99,
    width: "100%",
    overflow: "hidden",
    marginBottom: 10,
  },
  heroScoreBarFill: { height: 5, borderRadius: 99 },
  heroTierBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 99,
    alignSelf: "center",
  },
  heroTierText: {
    fontSize: 7.5,
    fontFamily: "Helvetica-Bold",
    textTransform: "uppercase",
    letterSpacing: 1,
  },

  // ── Body ──
  body: { paddingHorizontal: 30, paddingTop: 14, paddingBottom: 16 },

  // ── Section header ──
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
    gap: 7,
  },
  sectionAccent: { width: 3, height: 15, borderRadius: 2 },
  sectionTitle: {
    fontSize: 8.5,
    fontFamily: "Helvetica-Bold",
    color: C.slate800,
    textTransform: "uppercase",
    letterSpacing: 1.5,
  },

  // ── Executive summary card ──
  summaryCard: {
    backgroundColor: C.white,
    borderRadius: 8,
    padding: 12,
    border: `1px solid ${C.slate200}`,
    marginBottom: 10,
  },
  summaryRow: { flexDirection: "row", marginBottom: 5, gap: 8 },
  summaryLine: { width: 2, backgroundColor: C.sky, borderRadius: 1, flexShrink: 0 },
  summaryText: { flex: 1, fontSize: 8, color: C.slate600, lineHeight: 1.55 },

  // ── Score grid ──
  scoresCard: {
    backgroundColor: C.white,
    borderRadius: 8,
    padding: 12,
    border: `1px solid ${C.slate200}`,
  },
  scoresNote: { fontSize: 7.5, color: C.slate500, marginBottom: 8 },
  scoreGrid: { flexDirection: "row", flexWrap: "wrap", marginRight: -8 },
  scoreItem: { width: "50%", paddingRight: 8, paddingBottom: 8 },
  scoreItemInner: {
    backgroundColor: C.slate50,
    borderRadius: 6,
    padding: 8,
    border: `1px solid ${C.slate100}`,
  },
  scoreItemTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    marginBottom: 5,
  },
  scoreItemLabel: { fontSize: 7.5, color: C.slate500, flex: 1, lineHeight: 1.3 },
  scoreItemVal: { fontSize: 13, fontFamily: "Helvetica-Bold" },
  scoreTrack: {
    height: 5,
    backgroundColor: C.slate200,
    borderRadius: 99,
    overflow: "hidden",
    marginBottom: 4,
  },
  scoreFill: { height: 5, borderRadius: 99 },
  benchRow: { flexDirection: "row", justifyContent: "flex-end" },
  benchText: { fontSize: 6.5, color: C.slate500 },

  // ── Two-col layout ──
  twoCol: { flexDirection: "row", gap: 8, marginBottom: 8 },
  card: {
    flex: 1,
    backgroundColor: C.white,
    borderRadius: 8,
    padding: 10,
    border: `1px solid ${C.slate200}`,
  },
  cardTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
    paddingBottom: 6,
    borderBottom: `1px solid ${C.slate100}`,
    gap: 6,
  },
  cardTitleDot: { width: 6, height: 6, borderRadius: 3 },
  cardTitle: {
    fontSize: 7.5,
    fontFamily: "Helvetica-Bold",
    color: C.slate700,
    textTransform: "uppercase",
    letterSpacing: 1.2,
  },
  fullCard: {
    backgroundColor: C.white,
    borderRadius: 8,
    padding: 12,
    border: `1px solid ${C.slate200}`,
    marginBottom: 8,
  },

  // ── Bullet list ──
  bulletRow: { flexDirection: "row", marginBottom: 4, gap: 6 },
  bulletDot: {
    width: 5,
    height: 5,
    borderRadius: 99,
    marginTop: 2.5,
    flexShrink: 0,
  },
  bulletText: { flex: 1, fontSize: 7.5, color: C.slate600, lineHeight: 1.5 },

  // ── Weak points ──
  weakRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 5,
    gap: 6,
  },
  weakNumCircle: {
    width: 13,
    height: 13,
    borderRadius: 7,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  weakNumText: { fontSize: 6.5, fontFamily: "Helvetica-Bold", color: C.white },
  severityBadge: {
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderRadius: 4,
    flexShrink: 0,
    marginTop: 1,
  },
  severityText: {
    fontSize: 6,
    fontFamily: "Helvetica-Bold",
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  weakText: { flex: 1, fontSize: 7.5, color: C.slate600, lineHeight: 1.45 },

  // ── Quick wins ──
  winRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 5,
    gap: 8,
  },
  winNum: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: C.sky,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  winNumText: { fontSize: 7.5, fontFamily: "Helvetica-Bold", color: C.white },
  winText: { flex: 1, fontSize: 8, color: C.slate700, lineHeight: 1.4 },
  winMeta: { flexDirection: "row", gap: 5 },
  winTag: {
    fontSize: 6.5,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    fontFamily: "Helvetica-Bold",
  },

  // ── Roadmap ──
  roadmapPhase: { marginBottom: 7 },
  phaseHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 4,
  },
  phaseNumBadge: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  phaseNumText: { fontSize: 9, fontFamily: "Helvetica-Bold", color: C.white },
  phaseTitleCol: { flex: 1 },
  phaseTitle: { fontSize: 8.5, fontFamily: "Helvetica-Bold", color: C.slate800 },
  phaseGoal: { fontSize: 7, color: C.slate500, marginTop: 1 },
  phaseTasks: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginLeft: 30,
    paddingTop: 7,
    paddingHorizontal: 8,
    paddingBottom: 4,
    backgroundColor: C.slate50,
    borderRadius: 6,
    border: `1px solid ${C.slate100}`,
  },
  phaseTask: { width: "50%", flexDirection: "row", gap: 5, paddingRight: 8, marginBottom: 3 },
  phaseTaskDot: {
    width: 4,
    height: 4,
    borderRadius: 99,
    backgroundColor: C.slate300,
    marginTop: 3.5,
    flexShrink: 0,
  },
  phaseTaskText: { flex: 1, fontSize: 7, color: C.slate600, lineHeight: 1.45 },

  // ── Opportunities ──
  oppCard: {
    borderRadius: 9,
    marginBottom: 9,
    overflow: "hidden",
    border: `1px solid ${C.slate200}`,
  },
  oppHeader: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  oppIdx: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "rgba(255,255,255,0.15)",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    marginRight: 8,
  },
  oppIdxText: { fontSize: 8, fontFamily: "Helvetica-Bold", color: "rgba(255,255,255,0.80)" },
  oppTitle: {
    fontSize: 9,
    fontFamily: "Helvetica-Bold",
    color: C.white,
    flex: 1,
    paddingRight: 8,
  },
  oppTimeBadge: {
    backgroundColor: "rgba(255,255,255,0.12)",
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 99,
  },
  oppTime: { fontSize: 7, color: "rgba(255,255,255,0.80)", fontFamily: "Helvetica-Bold" },
  oppBody: {
    backgroundColor: C.white,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  oppDesc: {
    fontSize: 7.5,
    color: C.slate600,
    lineHeight: 1.55,
    marginBottom: 8,
  },
  oppImpactRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingTop: 7,
    borderTop: `1px solid ${C.slate100}`,
  },
  oppImpactLabel: {
    fontSize: 6.5,
    color: C.slate500,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  oppImpactValue: { fontSize: 8, fontFamily: "Helvetica-Bold", color: C.blue },

  // ── Impact matrix ──
  matrixGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  matrixCard: {
    width: "49%",
    borderRadius: 7,
    padding: 9,
  },
  matrixLabelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginBottom: 6,
  },
  matrixDot: { width: 7, height: 7, borderRadius: 99 },
  matrixLabel: {
    fontSize: 7.5,
    fontFamily: "Helvetica-Bold",
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },

  // ── CTA ──
  ctaBox: {
    backgroundColor: C.navyMid,
    borderRadius: 10,
    overflow: "hidden",
    marginBottom: 8,
  },
  ctaTopBar: { height: 3, backgroundColor: C.sky },
  ctaInner: { padding: 18 },
  ctaTitle: {
    fontSize: 14,
    fontFamily: "Helvetica-Bold",
    color: C.white,
    marginBottom: 5,
  },
  ctaSub: {
    fontSize: 8,
    color: "rgba(255,255,255,0.75)",
    lineHeight: 1.65,
    marginBottom: 14,
  },
  ctaDivider: { height: 1, backgroundColor: "rgba(255,255,255,0.08)", marginBottom: 14 },
  ctaGrid: { flexDirection: "row", gap: 14 },
  ctaItem: { flex: 1 },
  ctaItemLabel: {
    fontSize: 6,
    color: "rgba(255,255,255,0.65)",
    textTransform: "uppercase",
    letterSpacing: 1.8,
    marginBottom: 2,
  },
  ctaItemValue: { fontSize: 8.5, fontFamily: "Helvetica-Bold", color: C.white },

  // ── Footer ──
  footer: {
    marginTop: "auto",
    marginHorizontal: 30,
    paddingTop: 7,
    paddingBottom: 12,
    borderTop: `1px solid ${C.slate200}`,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  footerText: { fontSize: 6.5, color: C.slate500 },
});

// ── Sub-components ────────────────────────────────────────────────────────────

function PageHeader({
  logoSrc,
  rightTop,
  rightBottom,
  page,
}: {
  logoSrc?: string;
  rightTop: string;
  rightBottom: string;
  page: string;
}) {
  return (
    <View style={s.header}>
      <View style={s.headerRow}>
        <View>
          {logoSrc ? (
            <Image src={logoSrc} style={s.logoImg} />
          ) : (
            <>
              <Text style={s.brandText}>QUBELIA</Text>
              <Text style={s.brandSub}>Software a medida · Sevilla</Text>
            </>
          )}
        </View>
        <View style={s.headerRight}>
          <Text style={s.headerDate}>{rightTop}</Text>
          <Text style={s.headerPage}>{rightBottom}  ·  {page}</Text>
        </View>
      </View>
      <View style={s.accentStripe}>
        <View style={s.accentSky} />
        <View style={s.accentViolet} />
        <View style={s.accentEmerald} />
      </View>
    </View>
  );
}

function SectionHeader({ color, title }: { color: string; title: string }) {
  return (
    <View style={s.sectionHeader}>
      <View style={[s.sectionAccent, { backgroundColor: color }]} />
      <Text style={s.sectionTitle}>{title}</Text>
    </View>
  );
}

function CardTitleRow({ color, title }: { color: string; title: string }) {
  return (
    <View style={s.cardTitleRow}>
      <View style={[s.cardTitleDot, { backgroundColor: color }]} />
      <Text style={s.cardTitle}>{title}</Text>
    </View>
  );
}

function BulletItem({ text, color = C.sky }: { text: string; color?: string }) {
  return (
    <View style={s.bulletRow}>
      <View style={[s.bulletDot, { backgroundColor: color }]} />
      <Text style={s.bulletText}>{text}</Text>
    </View>
  );
}

function ScoreAreaBar({
  label,
  value,
  reference,
}: {
  label: string;
  value: number;
  reference: number;
}) {
  const color = LEVEL_COLORS[scoreBucket(value)].text;
  return (
    <View style={s.scoreItem}>
      <View style={s.scoreItemInner}>
        <View style={s.scoreItemTop}>
          <Text style={s.scoreItemLabel}>{label}</Text>
          <Text style={[s.scoreItemVal, { color }]}>{value}</Text>
        </View>
        <View style={s.scoreTrack}>
          <View style={[s.scoreFill, { backgroundColor: color, width: `${value}%` }]} />
        </View>
        <View style={s.benchRow}>
          <Text style={s.benchText}>Referencia orientativa: {reference}</Text>
        </View>
      </View>
    </View>
  );
}

function WeakPointRow({
  text,
  severity,
  index,
}: {
  text: string;
  severity: string;
  index: number;
}) {
  const cfg =
    {
      critical: { bg: C.redLt,    color: C.red,    label: "Crítico", circleBg: C.red },
      high:     { bg: C.amberLt,  color: C.amber,  label: "Alto",    circleBg: C.amber },
      medium:   { bg: C.slate100, color: C.slate500, label: "Medio", circleBg: C.slate400 },
    }[severity] ?? { bg: C.slate100, color: C.slate500, label: "Medio", circleBg: C.slate400 };

  return (
    <View style={s.weakRow}>
      <View style={[s.weakNumCircle, { backgroundColor: cfg.circleBg }]}>
        <Text style={s.weakNumText}>{index + 1}</Text>
      </View>
      <View style={[s.severityBadge, { backgroundColor: cfg.bg }]}>
        <Text style={[s.severityText, { color: cfg.color }]}>{cfg.label}</Text>
      </View>
      <Text style={s.weakText}>{text}</Text>
    </View>
  );
}

function QuickWinRow({
  win,
  index,
}: {
  win: AuditReport["quickWins"][number];
  index: number;
}) {
  const effortColor = win.effort === "low" ? C.emerald : C.amber;
  return (
    <View style={s.winRow}>
      <View style={s.winNum}>
        <Text style={s.winNumText}>{index + 1}</Text>
      </View>
      <Text style={s.winText}>{win.text}</Text>
      <View style={s.winMeta}>
        <Text style={[s.winTag, { backgroundColor: C.slate100, color: C.slate500 }]}>
          {win.timeframe}
        </Text>
        <Text
          style={[s.winTag, { backgroundColor: `${effortColor}22`, color: effortColor }]}
        >
          {win.effort === "low" ? "Poco esfuerzo" : "Esfuerzo medio"}
        </Text>
      </View>
    </View>
  );
}

// ── Document ─────────────────────────────────────────────────────────────────

export default function AuditReportPdf({
  report,
  scores,
  verticalLabel,
  goalLabel,
  logoSrc,
}: Props) {
  const today = new Date().toLocaleDateString("es-ES", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
  const level = scoreBucket(scores.total);

  const phaseColors   = [C.amber, C.sky, C.emerald];
  const oppBgColors   = [C.navyLight, "#1a3050", "#162840"];

  const matrixColorMap = {
    green: { bg: C.emeraldLt, text: C.emerald },
    blue:  { bg: C.skyLight,  text: C.blue },
    amber: { bg: C.amberLt,   text: C.amber },
    red:   { bg: C.redLt,     text: C.red },
  };

  return (
    <Document title="Análisis gratuito de tu negocio" author="Qubelia" language="es-ES">

      {/* ═══════════════════════════════════════════════════════════════════
          PAGE 1 — Cover, score hero, and area breakdown
      ═════════════════════════════════════════════════════════════════════ */}
      <Page size="A4" style={s.page}>

        <PageHeader
          logoSrc={logoSrc}
          rightTop={`Generado el ${today}`}
          rightBottom="ANÁLISIS GRATUITO"
          page="1 / 3"
        />

        {/* ── Hero strip ── */}
        <View style={s.heroStrip}>
          <View style={s.heroLeft}>
            <View style={s.heroReportBadge}>
              <View style={s.heroReportDot} />
              <Text style={s.heroReportLabel}>Informe de resultados</Text>
            </View>
            <Text style={s.heroTitle}>{"Análisis gratuito\nde tu negocio"}</Text>
            <View style={s.heroPillRow}>
              <Text style={s.heroPill}>8 áreas analizadas</Text>
              <Text style={s.heroPill}>Referencia orientativa</Text>
              <Text style={s.heroPill}>Plan de 90 días</Text>
            </View>
            <View style={s.heroMetaRow}>
              <View style={s.heroMetaItem}>
                <View style={s.heroMetaDot} />
                <Text style={s.heroMetaLabel}>Sector:</Text>
                <Text style={s.heroMetaValue}>{verticalLabel}</Text>
              </View>
              <View style={s.heroMetaItem}>
                <View style={s.heroMetaDot} />
                <Text style={s.heroMetaLabel}>Objetivo:</Text>
                <Text style={s.heroMetaValue}>{goalLabel}</Text>
              </View>
            </View>
          </View>

          <View style={s.heroRight}>
            <Text style={s.heroScoreLabel}>Puntuación global</Text>
            <Text style={s.heroScore}>{scores.total}</Text>
            <Text style={s.heroScoreOf}>/100</Text>
            <View style={s.heroScoreBarTrack}>
              <View
                style={[
                  s.heroScoreBarFill,
                  { backgroundColor: LEVEL_COLORS[level].bg, width: `${scores.total}%` },
                ]}
              />
            </View>
            <View style={[s.heroTierBadge, { backgroundColor: LEVEL_COLORS[level].bg }]}>
              <Text style={[s.heroTierText, { color: LEVEL_COLORS[level].text }]}>Nivel {LEVEL_LABELS[level]}</Text>
            </View>
          </View>
        </View>

        {/* ── Body ── */}
        <View style={s.body}>

          {/* Executive summary */}
          <View style={s.summaryCard}>
            <SectionHeader color={C.sky} title="Resumen" />
            {report.summary.map((line, i) => (
              <View key={i} style={s.summaryRow}>
                <View style={s.summaryLine} />
                <Text style={s.summaryText}>{line}</Text>
              </View>
            ))}
          </View>

          {/* Score areas */}
          <View style={s.scoresCard}>
            <SectionHeader color={C.blue} title="Puntuación por área" />
            <Text style={s.scoresNote}>La referencia es orientativa. La pone Qubelia para cada sector.</Text>
            <View style={s.scoreGrid}>
              {AUDIT_AREAS.map((area) => (
                <ScoreAreaBar
                  key={area}
                  label={AREA_LABELS[area]}
                  value={scores[area]}
                  reference={report.benchmarks[area]}
                />
              ))}
            </View>
          </View>

        </View>

        {/* Footer */}
        <View style={s.footer}>
          <Text style={s.footerText}>
            Informe generado a partir de tus respuestas · qubelia.es
          </Text>
          <Text style={s.footerText}>Página 1 de 3</Text>
        </View>
      </Page>

      {/* ═══════════════════════════════════════════════════════════════════
          PAGE 2 — Weak points, quick wins & roadmap
      ═════════════════════════════════════════════════════════════════════ */}
      <Page size="A4" style={s.page}>

        <PageHeader
          logoSrc={logoSrc}
          rightTop="Primeros pasos y plan de 90 días"
          rightBottom="ANÁLISIS GRATUITO"
          page="2 / 3"
        />

        <View style={s.body}>

          <View style={s.twoCol}>

            {/* Strengths */}
            <View style={[s.card, { flex: 1 }]}>
              <CardTitleRow color={C.emerald} title="Puntos fuertes" />
              {report.strengths.map((t, i) => (
                <BulletItem key={i} text={t} color={C.emerald} />
              ))}
            </View>

            {/* Weak points */}
            {report.weakPoints.length > 0 && (
              <View style={[s.card, { flex: 1.5 }]}>
                <CardTitleRow color={C.red} title="Puntos flojos" />
                {report.weakPoints.map((w, i) => (
                  <WeakPointRow key={i} text={w.text} severity={w.severity} index={i} />
                ))}
              </View>
            )}

          </View>

          {/* Quick wins */}
          <View style={s.fullCard}>
            <SectionHeader color={C.sky} title="Primeros pasos" />
            {report.quickWins.map((w, i) => (
              <QuickWinRow key={i} win={w} index={i} />
            ))}
          </View>

          {/* Roadmap */}
          <View style={s.fullCard}>
            <SectionHeader color={C.violet} title="Plan de 90 días" />
            {report.roadmap.map((phase, pi) => (
              <View key={pi} style={[s.roadmapPhase, { marginBottom: pi < report.roadmap.length - 1 ? 7 : 0 }]}>
                <View style={s.phaseHeaderRow}>
                  <View style={[s.phaseNumBadge, { backgroundColor: phaseColors[pi % 3] }]}>
                    <Text style={s.phaseNumText}>{pi + 1}</Text>
                  </View>
                  <View style={s.phaseTitleCol}>
                    <Text style={s.phaseTitle}>{phase.title}</Text>
                    <Text style={s.phaseGoal}>{phase.goal}</Text>
                  </View>
                </View>
                <View style={s.phaseTasks}>
                  {phase.tasks.map((task, ti) => (
                    <View key={ti} style={s.phaseTask}>
                      <View style={s.phaseTaskDot} />
                      <Text style={s.phaseTaskText}>{task}</Text>
                    </View>
                  ))}
                </View>
              </View>
            ))}
          </View>

        </View>

        <View style={s.footer}>
          <Text style={s.footerText}>
            Informe generado a partir de tus respuestas · qubelia.es
          </Text>
          <Text style={s.footerText}>Página 2 de 3</Text>
        </View>
      </Page>

      {/* ═══════════════════════════════════════════════════════════════════
          PAGE 3 — Opportunities, impact matrix & CTA
      ═════════════════════════════════════════════════════════════════════ */}
      <Page size="A4" style={s.page}>

        <PageHeader
          logoSrc={logoSrc}
          rightTop="Oportunidades de mejora"
          rightBottom="ANÁLISIS GRATUITO"
          page="3 / 3"
        />

        <View style={s.body}>

          {/* Strategic opportunities */}
          {report.opportunities.length > 0 && <SectionHeader color={C.emerald} title="Oportunidades de mejora" />}
          {report.opportunities.map((opp, i) => (
            <View
              key={i}
              style={[s.oppCard, { marginBottom: i < report.opportunities.length - 1 ? 9 : 12 }]}
            >
              <View style={[s.oppHeader, { backgroundColor: oppBgColors[i % 3] }]}>
                <View style={s.oppIdx}>
                  <Text style={s.oppIdxText}>{i + 1}</Text>
                </View>
                <Text style={s.oppTitle}>{opp.title}</Text>
                <View style={s.oppTimeBadge}>
                  <Text style={s.oppTime}>{opp.timeframe}</Text>
                </View>
              </View>
              <View style={s.oppBody}>
                <Text style={s.oppDesc}>{opp.description}</Text>
                <View style={s.oppImpactRow}>
                  <Text style={s.oppImpactLabel}>Qué mejora:</Text>
                  <Text style={s.oppImpactValue}>{opp.estimatedImpact}</Text>
                </View>
              </View>
            </View>
          ))}

          {/* Impact matrix */}
          <View style={s.fullCard}>
            <SectionHeader color={C.amber} title="Impacto y esfuerzo" />
            <View style={s.matrixGrid}>
              {report.impactMatrix.map((group) => {
                const colors =
                  matrixColorMap[group.color as keyof typeof matrixColorMap] ??
                  matrixColorMap.blue;
                return (
                  <View
                    key={group.label}
                    style={[s.matrixCard, { backgroundColor: colors.bg }]}
                  >
                    <View style={s.matrixLabelRow}>
                      <View style={[s.matrixDot, { backgroundColor: colors.text }]} />
                      <Text style={[s.matrixLabel, { color: colors.text }]}>
                        {group.label}
                      </Text>
                    </View>
                    {group.items.map((item, i) => (
                      <BulletItem key={i} text={item} color={colors.text} />
                    ))}
                  </View>
                );
              })}
            </View>
          </View>

          {/* CTA */}
          <View style={s.ctaBox}>
            <View style={s.ctaTopBar} />
            <View style={s.ctaInner}>
              <Text style={s.ctaTitle}>Comentamos tu resultado</Text>
              <Text style={s.ctaSub}>
                Cuéntanos qué proceso te frena. La primera conversación son 30 minutos, sin coste. Te respondemos en 24 horas laborables.
              </Text>
              <View style={s.ctaDivider} />
              <View style={s.ctaGrid}>
                <View style={s.ctaItem}>
                  <Text style={s.ctaItemLabel}>Correo</Text>
                  <Text style={s.ctaItemValue}>{CONTACT.email}</Text>
                </View>
                <View style={s.ctaItem}>
                  <Text style={s.ctaItemLabel}>Teléfono</Text>
                  <Text style={s.ctaItemValue}>{CONTACT.phone}</Text>
                </View>
                <View style={s.ctaItem}>
                  <Text style={s.ctaItemLabel}>Web</Text>
                  <Text style={s.ctaItemValue}>qubelia.es</Text>
                </View>
                <View style={s.ctaItem}>
                  <Text style={s.ctaItemLabel}>Ubicación</Text>
                  <Text style={s.ctaItemValue}>{CONTACT.city}</Text>
                </View>
              </View>
            </View>
          </View>

        </View>

        <View style={s.footer}>
          <Text style={s.footerText}>
            Informe generado a partir de tus respuestas · qubelia.es
          </Text>
          <Text style={s.footerText}>Página 3 de 3</Text>
        </View>
      </Page>

    </Document>
  );
}
