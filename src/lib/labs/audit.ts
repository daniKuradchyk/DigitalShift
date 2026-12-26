import { z } from "zod";
import { isEmail } from "@/lib/utils";

// ── Option arrays ──────────────────────────────────────────────────────────────

const verticalOptions  = ["local", "ecommerce", "despacho", "clinica", "restaurante", "saas", "inmobiliaria", "educacion"] as const;
const goalOptions      = ["captar-leads", "vender-mas", "ahorrar-tiempo", "reducir-errores", "mejorar-control", "escalar", "digitalizar"] as const;
const companySizeOpts  = ["solo", "2-5", "6-20", "20+"] as const;
const yearsOpts        = ["menos-1", "1-3", "3-10", "10+"] as const;

const websiteOptions   = ["none", "basic", "ok", "optimized"] as const;
const websiteSpeedOpts = ["slow", "ok", "fast"] as const;
const seoOpts          = ["none", "basic", "active"] as const;
const brandOpts        = ["none", "partial", "full"] as const;

const channelOptions   = ["boca-oreja", "rrss", "seo", "ads", "email", "marketplaces", "partners", "otro"] as const;
const monthlyLeadsOpts = ["0-5", "6-20", "21-50", "50+"] as const;
const contentOpts      = ["none", "sporadic", "planned", "systematic"] as const;
const paidAdsOpts      = ["none", "testing", "optimized"] as const;
const emailMktOpts     = ["none", "newsletter", "automated"] as const;
const trackingOptions  = ["none", "basic", "events"] as const;
const segmentOptions   = ["none", "basic", "defined"] as const;

const leadToolOptions  = ["manual", "spreadsheet", "crm", "integrated"] as const;
const responseOptions  = ["menos-1h", "mismo-dia", "24-48h", "mas-48h"] as const;
const followUpOptions  = ["sin-proceso", "basico", "regular", "automatizado"] as const;
const conversionOpts   = ["none", "basic", "optimized"] as const;
const forecastOptions  = ["none", "basic", "defined"] as const;
const salesTeamOpts    = ["solo", "1-3", "4+"] as const;

const repetitionOpts   = ["bajo", "medio", "alto"] as const;
const automationOpts   = ["ninguna", "no-code", "integraciones", "custom"] as const;
const errorRateOpts    = ["raro", "ocasional", "frecuente"] as const;
const deliveryOpts     = ["variable", "mostly", "always"] as const;

const retentionOpts    = ["none", "basic", "defined"] as const;
const feedbackOpts     = ["none", "sporadic", "regular"] as const;
const supportTimeOpts  = ["hours", "days", "weeks"] as const;
const referralOpts     = ["none", "informal", "structured"] as const;

const kpiOpts          = ["none", "basic", "defined"] as const;
const reportingOpts    = ["nunca", "mensual", "semanal", "diario"] as const;
const crmOpts          = ["none", "crm", "erp"] as const;
const aiToolsOpts      = ["none", "casual", "integrated", "custom"] as const;
const decisionOpts     = ["gut", "data-informed", "data-driven"] as const;

const marginOpts       = ["unknown", "rough", "by-line"] as const;
const cashflowOpts     = ["none", "monthly", "weekly"] as const;
const pricingOpts      = ["no-review", "annual", "quarterly"] as const;
const costStructOpts   = ["unknown", "basic", "detailed"] as const;
const paymentTermsOpts = ["immediate", "30d", "60d+"] as const;
const finForecastOpts  = ["none", "basic", "12m+"] as const;

// ── Zod schema ─────────────────────────────────────────────────────────────────

export const auditAnswersSchema = z.object({
  vertical:         z.enum(verticalOptions, { message: "Selecciona un perfil" }),
  goal:             z.enum(goalOptions,     { message: "Selecciona un objetivo" }),
  companySize:      z.enum(companySizeOpts),
  yearsInBusiness:  z.enum(yearsOpts),

  digital: z.object({
    websiteStatus:    z.enum(websiteOptions),
    websiteSpeed:     z.enum(websiteSpeedOpts),
    mobileOptimized:  z.boolean(),
    seoStrategy:      z.enum(seoOpts),
    valuePropClarity: z.boolean(),
    ctaClarity:       z.boolean(),
    brandConsistency: z.enum(brandOpts),
    googlePresence:   z.boolean(),
  }),

  marketing: z.object({
    mainChannel:     z.enum(channelOptions),
    monthlyLeads:    z.enum(monthlyLeadsOpts),
    contentStrategy: z.enum(contentOpts),
    paidAds:         z.enum(paidAdsOpts),
    emailMarketing:  z.enum(emailMktOpts),
    tracking:        z.enum(trackingOptions),
    segmentClarity:  z.enum(segmentOptions),
  }),

  sales: z.object({
    leadTool:            z.enum(leadToolOptions),
    responseTime:        z.enum(responseOptions),
    followUp:            z.enum(followUpOptions),
    conversionTracking:  z.enum(conversionOpts),
    conversionRateKnown: z.boolean(),
    averageTicketKnown:  z.boolean(),
    forecastLevel:       z.enum(forecastOptions),
    salesTeamSize:       z.enum(salesTeamOpts),
  }),

  operations: z.object({
    processDocumentation: z.boolean(),
    repetitionLevel:      z.enum(repetitionOpts),
    automationLevel:      z.enum(automationOpts),
    errorRate:            z.enum(errorRateOpts),
    qualityControl:       z.boolean(),
    deliveryConsistency:  z.enum(deliveryOpts),
    bottleneck:           z.string().trim().max(200, "Texto demasiado largo").optional(),
  }),

  customers: z.object({
    retentionTracking:   z.enum(retentionOpts),
    feedbackLoop:        z.enum(feedbackOpts),
    supportResponseTime: z.enum(supportTimeOpts),
    complaintResolution: z.boolean(),
    ltvKnown:            z.boolean(),
    referralProgram:     z.enum(referralOpts),
  }),

  data: z.object({
    kpiUsage:           z.enum(kpiOpts),
    reportingFrequency: z.enum(reportingOpts),
    crmErp:             z.enum(crmOpts),
    dashboardExists:    z.boolean(),
    aiToolsUsage:       z.enum(aiToolsOpts),
    decisionMaking:     z.enum(decisionOpts),
  }),

  finance: z.object({
    marginVisibility:       z.enum(marginOpts),
    cashflowControl:        z.enum(cashflowOpts),
    pricingReview:          z.enum(pricingOpts),
    costStructureVisibility: z.enum(costStructOpts),
    profitPerClientKnown:   z.boolean(),
    paymentTerms:           z.enum(paymentTermsOpts),
    financialForecasting:   z.enum(finForecastOpts),
  }),

  risk: z.object({
    backups:          z.boolean(),
    accessControl:    z.boolean(),
    rgpdBasics:       z.boolean(),
    securityUpdates:  z.boolean(),
    incidentResponse: z.boolean(),
    dataEncryption:   z.boolean(),
  }),
});

const contactSchema = z.object({
  wantsEmail:  z.boolean(),
  contactName: z.string().trim().max(120, "Texto demasiado largo").optional(),
  email:       z.string().trim().max(200, "Texto demasiado largo").optional(),
  companyName: z.string().trim().max(120, "Texto demasiado largo").optional(),
  website:     z.string().trim().max(200, "Texto demasiado largo").optional(),
  phone:       z.string().trim().max(200, "Texto demasiado largo").optional(),
  consent:     z.boolean(),
}).superRefine((value, ctx) => {
  const hasContact =
    value.wantsEmail ||
    Boolean(value.email?.trim()) ||
    Boolean(value.contactName?.trim()) ||
    Boolean(value.companyName?.trim()) ||
    Boolean(value.website?.trim()) ||
    Boolean(value.phone?.trim());
  if (!hasContact) return;
  const email = value.email?.trim() ?? "";
  if (!email) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Escribe tu correo", path: ["email"] });
  } else if (!isEmail(email)) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, message: "El correo no es válido", path: ["email"] });
  }
  const website = value.website?.trim();
  if (website) {
    try {
      const parsed = new URL(/^https?:\/\//i.test(website) ? website : `https://${website}`);
      if (!parsed.hostname.includes(".")) throw new Error("invalid");
    } catch {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: "La web no es válida", path: ["website"] });
    }
  }
  const phone = value.phone?.trim();
  if (phone && phone.replace(/\D/g, "").length < 7) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, message: "El teléfono no es válido", path: ["phone"] });
  }
  if (!value.consent) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Debes aceptar la política de privacidad", path: ["consent"] });
  }
});

export const auditSubmissionSchema = auditAnswersSchema.extend({ contact: contactSchema });

// ── TypeScript types ───────────────────────────────────────────────────────────

export type AuditVertical   = (typeof verticalOptions)[number];
export type AuditGoal       = (typeof goalOptions)[number];
export type AuditAnswers    = z.infer<typeof auditAnswersSchema>;
export type AuditContact    = z.infer<typeof contactSchema>;
export type AuditSubmission = z.infer<typeof auditSubmissionSchema>;

type AreaScores = {
  digital:     number;
  acquisition: number;
  sales:       number;
  operations:  number;
  customers:   number;
  data:        number;
  finance:     number;
  risk:        number;
};
export type AuditScores = AreaScores & { total: number };

export type WeakPoint  = { text: string; severity: "critical" | "high" | "medium" };
type QuickWin   = { text: string; timeframe: string; effort: "low" | "medium"; impact: "high" | "medium" };
export type Opportunity = { title: string; description: string; estimatedImpact: string; timeframe: string };
export type RoadmapPhase = { title: string; goal: string; tasks: string[] };

export type AuditReport = {
  summary:      string[];
  strengths:    string[];
  weakPoints:   WeakPoint[];
  quickWins:    QuickWin[];
  opportunities: Opportunity[];
  roadmap:      RoadmapPhase[];
  impactMatrix: Array<{ label: string; color: "green" | "blue" | "amber" | "red"; items: string[] }>;
  benchmarks:   AreaScores;
};

export type AuditResult = { scores: AuditScores; report: AuditReport };

// ── Labels ─────────────────────────────────────────────────────────────────────

export const VERTICAL_LABELS: Record<AuditVertical, string> = {
  local:        "Pyme local",
  ecommerce:    "Tienda online",
  despacho:     "Despacho profesional",
  clinica:      "Clínica o centro de salud",
  restaurante:  "Restauración",
  saas:         "Software y tecnología",
  inmobiliaria: "Inmobiliaria",
  educacion:    "Educación",
};

export const GOAL_LABELS: Record<AuditGoal, string> = {
  "captar-leads":    "Conseguir más clientes",
  "vender-mas":      "Vender más",
  "ahorrar-tiempo":  "Ahorrar tiempo",
  "reducir-errores": "Reducir errores",
  "mejorar-control": "Tener más control",
  escalar:           "Crecer con orden",
  digitalizar:       "Digitalizar procesos",
};

export const AREA_LABELS: Record<keyof AreaScores, string> = {
  digital:     "Presencia digital",
  acquisition: "Captación",
  sales:       "Ventas",
  operations:  "Operaciones",
  customers:   "Clientes",
  data:        "Datos",
  finance:     "Finanzas",
  risk:        "Seguridad",
};
export const AUDIT_AREAS = Object.keys(AREA_LABELS) as Array<keyof AreaScores>;

// ── Vertical weights (must each sum to 100) ────────────────────────────────────

const VERTICAL_WEIGHTS: Record<AuditVertical, AreaScores> = {
  local:        { digital: 18, acquisition: 22, sales: 12, operations: 14, customers: 14, data:  8, finance:  8, risk:  4 },
  ecommerce:    { digital: 14, acquisition: 20, sales: 14, operations: 15, customers: 12, data: 12, finance:  8, risk:  5 },
  despacho:     { digital: 10, acquisition:  8, sales: 18, operations: 20, customers: 12, data: 10, finance: 14, risk:  8 },
  clinica:      { digital: 10, acquisition: 10, sales: 10, operations: 20, customers: 20, data: 10, finance: 10, risk: 10 },
  restaurante:  { digital: 12, acquisition: 20, sales:  8, operations: 24, customers: 16, data:  8, finance: 10, risk:  2 },
  saas:         { digital: 12, acquisition: 18, sales: 18, operations: 12, customers: 15, data: 15, finance:  7, risk:  3 },
  inmobiliaria: { digital: 12, acquisition: 20, sales: 24, operations: 10, customers: 12, data:  8, finance: 10, risk:  4 },
  educacion:    { digital: 10, acquisition: 22, sales: 15, operations: 12, customers: 16, data: 10, finance: 10, risk:  5 },
};

// ── Reference scores ───────────────────────────────────────────────────────────
// Referencia orientativa que pone Qubelia. No es una media medida del sector.

const REFERENCE_SCORES: Record<AuditVertical, AreaScores> = {
  local:        { digital: 38, acquisition: 34, sales: 42, operations: 46, customers: 37, data: 25, finance: 32, risk: 26 },
  ecommerce:    { digital: 55, acquisition: 50, sales: 52, operations: 48, customers: 44, data: 52, finance: 40, risk: 35 },
  despacho:     { digital: 35, acquisition: 30, sales: 50, operations: 53, customers: 44, data: 33, finance: 47, risk: 37 },
  clinica:      { digital: 37, acquisition: 32, sales: 40, operations: 56, customers: 53, data: 35, finance: 38, risk: 51 },
  restaurante:  { digital: 42, acquisition: 48, sales: 36, operations: 51, customers: 52, data: 24, finance: 37, risk: 19 },
  saas:         { digital: 63, acquisition: 57, sales: 59, operations: 53, customers: 56, data: 66, finance: 49, risk: 47 },
  inmobiliaria: { digital: 46, acquisition: 53, sales: 61, operations: 39, customers: 41, data: 37, finance: 44, risk: 31 },
  educacion:    { digital: 48, acquisition: 51, sales: 44, operations: 41, customers: 47, data: 39, finance: 37, risk: 27 },
};

// ── Score maps ─────────────────────────────────────────────────────────────────

const sm = {
  website:          { none: 10, basic: 35, ok: 62, optimized: 88 },
  speed:            { slow: 20, ok: 58, fast: 88 },
  seo:              { none: 20, basic: 52, active: 82 },
  brand:            { none: 20, partial: 58, full: 88 },
  channel:          { "boca-oreja": 30, rrss: 52, seo: 68, ads: 70, email: 62, marketplaces: 58, partners: 52, otro: 38 },
  monthlyLeads:     { "0-5": 18, "6-20": 48, "21-50": 72, "50+": 88 },
  content:          { none: 15, sporadic: 38, planned: 68, systematic: 88 },
  paidAds:          { none: 20, testing: 52, optimized: 82 },
  emailMkt:         { none: 15, newsletter: 52, automated: 82 },
  tracking:         { none: 18, basic: 55, events: 88 },
  segment:          { none: 18, basic: 55, defined: 88 },
  leadTool:         { manual: 22, spreadsheet: 44, crm: 72, integrated: 88 },
  response:         { "menos-1h": 92, "mismo-dia": 72, "24-48h": 48, "mas-48h": 22 },
  followUp:         { "sin-proceso": 22, basico: 44, regular: 70, automatizado: 88 },
  conversion:       { none: 22, basic: 55, optimized: 88 },
  forecast:         { none: 22, basic: 55, defined: 88 },
  salesTeam:        { solo: 48, "1-3": 65, "4+": 82 },
  repetition:       { bajo: 82, medio: 54, alto: 22 },
  automation:       { ninguna: 18, "no-code": 50, integraciones: 72, custom: 88 },
  errorRate:        { raro: 82, ocasional: 52, frecuente: 18 },
  delivery:         { variable: 22, mostly: 60, always: 88 },
  retention:        { none: 18, basic: 54, defined: 88 },
  feedback:         { none: 15, sporadic: 50, regular: 82 },
  supportTime:      { hours: 88, days: 55, weeks: 18 },
  referral:         { none: 18, informal: 50, structured: 82 },
  kpi:              { none: 18, basic: 50, defined: 82 },
  reporting:        { nunca: 12, mensual: 50, semanal: 72, diario: 88 },
  crm:              { none: 22, crm: 62, erp: 82 },
  aiTools:          { none: 12, casual: 40, integrated: 70, custom: 88 },
  decision:         { gut: 18, "data-informed": 60, "data-driven": 88 },
  margin:           { unknown: 18, rough: 50, "by-line": 82 },
  cashflow:         { none: 18, monthly: 55, weekly: 82 },
  pricing:          { "no-review": 22, annual: 55, quarterly: 82 },
  costStruct:       { unknown: 18, basic: 54, detailed: 82 },
  paymentTerms:     { immediate: 82, "30d": 55, "60d+": 22 },
  finForecast:      { none: 18, basic: 50, "12m+": 82 },
};

// ── Helpers ────────────────────────────────────────────────────────────────────

function clamp(v: number) {
  if (!Number.isFinite(v)) return 0;
  return Math.max(0, Math.min(100, Math.round(v)));
}

function avg(...values: number[]) {
  if (!values.length) return 0;
  return values.reduce((a, b) => a + b, 0) / values.length;
}

// ── Main calculation ───────────────────────────────────────────────────────────

export function calculateAuditResult(answers: AuditAnswers): AuditResult {
  const d = answers.digital;
  const m = answers.marketing;
  const s = answers.sales;
  const o = answers.operations;
  const c = answers.customers;
  const dt = answers.data;
  const f = answers.finance;
  const r = answers.risk;

  const digital = clamp(avg(
    sm.website[d.websiteStatus],
    sm.speed[d.websiteSpeed],
    d.mobileOptimized   ? 82 : 22,
    sm.seo[d.seoStrategy],
    d.valuePropClarity  ? 82 : 22,
    d.ctaClarity        ? 82 : 22,
    sm.brand[d.brandConsistency],
    d.googlePresence    ? 75 : 18,
  ));

  const acquisition = clamp(avg(
    sm.channel[m.mainChannel],
    sm.monthlyLeads[m.monthlyLeads],
    sm.content[m.contentStrategy],
    sm.paidAds[m.paidAds],
    sm.emailMkt[m.emailMarketing],
    sm.tracking[m.tracking],
    sm.segment[m.segmentClarity],
  ));

  const salesScore = clamp(avg(
    sm.leadTool[s.leadTool],
    sm.response[s.responseTime],
    sm.followUp[s.followUp],
    sm.conversion[s.conversionTracking],
    s.conversionRateKnown ? 72 : 22,
    s.averageTicketKnown  ? 68 : 22,
    sm.forecast[s.forecastLevel],
    sm.salesTeam[s.salesTeamSize],
  ));

  const operations = clamp(avg(
    o.processDocumentation ? 75 : 22,
    sm.repetition[o.repetitionLevel],
    sm.automation[o.automationLevel],
    sm.errorRate[o.errorRate],
    o.qualityControl ? 75 : 22,
    sm.delivery[o.deliveryConsistency],
  ));

  const customers = clamp(avg(
    sm.retention[c.retentionTracking],
    sm.feedback[c.feedbackLoop],
    sm.supportTime[c.supportResponseTime],
    c.complaintResolution ? 75 : 22,
    c.ltvKnown            ? 72 : 22,
    sm.referral[c.referralProgram],
  ));

  const data = clamp(avg(
    sm.kpi[dt.kpiUsage],
    sm.reporting[dt.reportingFrequency],
    sm.crm[dt.crmErp],
    dt.dashboardExists ? 78 : 22,
    sm.aiTools[dt.aiToolsUsage],
    sm.decision[dt.decisionMaking],
  ));

  const finance = clamp(avg(
    sm.margin[f.marginVisibility],
    sm.cashflow[f.cashflowControl],
    sm.pricing[f.pricingReview],
    sm.costStruct[f.costStructureVisibility],
    f.profitPerClientKnown ? 75 : 22,
    sm.paymentTerms[f.paymentTerms],
    sm.finForecast[f.financialForecasting],
  ));

  const risk = clamp(
    (r.backups          ? 17 : 0) +
    (r.accessControl    ? 17 : 0) +
    (r.rgpdBasics       ? 17 : 0) +
    (r.securityUpdates  ? 17 : 0) +
    (r.incidentResponse ? 16 : 0) +
    (r.dataEncryption   ? 16 : 0)
  );

  const w = VERTICAL_WEIGHTS[answers.vertical];
  const total = clamp(
    digital     * (w.digital     / 100) +
    acquisition * (w.acquisition / 100) +
    salesScore  * (w.sales       / 100) +
    operations  * (w.operations  / 100) +
    customers   * (w.customers   / 100) +
    data        * (w.data        / 100) +
    finance     * (w.finance     / 100) +
    risk        * (w.risk        / 100)
  );

  const scores: AuditScores = { total, digital, acquisition, sales: salesScore, operations, customers, data, finance, risk };
  return { scores, report: buildReport(answers, scores) };
}

export function scoreBucket(total: number): "0-44" | "45-64" | "65-100" {
  if (total < 45) return "0-44";
  if (total < 65) return "45-64";
  return "65-100";
}

export const LEVEL_LABELS: Record<ReturnType<typeof scoreBucket>, string> = {
  "0-44": "Inicial",
  "45-64": "Intermedio",
  "65-100": "Avanzado",
};

// ── Report generation ──────────────────────────────────────────────────────────

function buildReport(answers: AuditAnswers, scores: AuditScores): AuditReport {
  const benchmarks   = REFERENCE_SCORES[answers.vertical];
  const weakPoints   = buildWeakPoints(answers, scores);
  const quickWins    = buildQuickWins(answers);
  const opportunities = buildOpportunities(answers, scores);
  const roadmap      = buildRoadmap(answers, scores, quickWins.slice(5));
  const strengths    = buildStrengths(scores, benchmarks);
  const impactMatrix = buildImpactMatrix(answers, quickWins);
  const summary      = buildSummary(answers, scores, weakPoints, benchmarks);

  return { summary, strengths, weakPoints: weakPoints.slice(0, 8), quickWins: quickWins.slice(0, 5), opportunities, roadmap, impactMatrix, benchmarks };
}

// ── Summary ────────────────────────────────────────────────────────────────────

function buildSummary(
  answers: AuditAnswers,
  scores: AuditScores,
  weakPoints: WeakPoint[],
  benchmarks: AreaScores
): string[] {
  const bucket = scoreBucket(scores.total);
  const criticalCount = weakPoints.filter(w => w.severity === "critical").length;
  const sortedByScore = [...AUDIT_AREAS].sort((a, b) => scores[a] - scores[b]);
  const worstArea = AREA_LABELS[sortedByScore[0]!].toLowerCase();
  const bestArea  = AREA_LABELS[sortedByScore[sortedByScore.length - 1]!].toLowerCase();

  const aboveReference = AUDIT_AREAS.filter(a => scores[a] > benchmarks[a]).length;

  return [
    `Tu puntuación es ${scores.total} de 100. ${
      bucket === "0-44"
        ? "Hay bases que reforzar en varias áreas."
        : bucket === "45-64"
        ? "La base funciona y quedan huecos concretos por cerrar."
        : "La base es sólida y toca afinar."
    }`,
    `El área con más puntos es ${bestArea}. La que menos tiene es ${worstArea}.`,
    criticalCount > 1
      ? `Hay ${criticalCount} puntos críticos. ${criticalCount > 8 ? "Aquí tienes los ocho primeros." : "Conviene resolverlos antes de crecer."}`
      : criticalCount === 1
      ? "Hay un punto crítico. Conviene resolverlo antes de crecer."
      : "No hay puntos críticos.",
    `Estás por encima de nuestra referencia en ${aboveReference} de 8 áreas. La referencia es nuestra, no una media medida del sector.`,
    answers.data.aiToolsUsage === "none"
      ? "No usas inteligencia artificial. Pruébala en una tarea concreta y mide si te ahorra tiempo."
      : answers.data.aiToolsUsage === "casual"
      ? "Usas la inteligencia artificial de vez en cuando. El siguiente paso es llevarla a una tarea que se repita cada semana."
      : "La inteligencia artificial ya forma parte de tu trabajo. Revisa en qué tareas ahorra tiempo y en cuáles no.",
  ];
}

// ── Strengths ──────────────────────────────────────────────────────────────────

function buildStrengths(scores: AuditScores, benchmarks: AreaScores): string[] {
  const above = AUDIT_AREAS
    .filter(a => scores[a] >= 55 && scores[a] > benchmarks[a])
    .sort((a, b) => (scores[b] - benchmarks[b]) - (scores[a] - benchmarks[a]))
    .slice(0, 3);

  if (!above.length) {
    return ["Todavía no destaca ninguna área. Los primeros pasos de este informe son un buen comienzo."];
  }

  return above.map(a => `${AREA_LABELS[a]}: ${scores[a]} de 100. Supera nuestra referencia, que es ${benchmarks[a]}.`);
}

// ── Weak points ────────────────────────────────────────────────────────────────

function buildWeakPoints(answers: AuditAnswers, scores: AuditScores): WeakPoint[] {
  const items: Array<WeakPoint & { priority: number }> = [];

  const add = (text: string, severity: WeakPoint["severity"], priority: number) => {
    items.push({ text, severity, priority });
  };

  // --- Digital
  if (answers.digital.websiteStatus === "none") {
    add("No tienes web. Quien busca lo que ofreces no encuentra una página tuya.", "critical", 1);
  } else {
    if (answers.digital.websiteStatus === "basic") add("Tu web informa, pero no invita a contactar.", "high", 2);
    if (!answers.digital.ctaClarity || !answers.digital.valuePropClarity) add("En tu web cuesta ver qué ofreces o cuál es el siguiente paso.", "high", 2);
    if (!answers.digital.mobileOptimized) add("Tu web no se usa bien en el móvil.", "high", 2);
  }
  if (answers.digital.seoStrategy === "none") add("No trabajas el posicionamiento en buscadores.", "high", 3);
  if (answers.digital.brandConsistency === "none") add("Tu logo, tus colores o tu tono cambian de un canal a otro.", "medium", 5);

  // --- Marketing
  if (answers.marketing.tracking === "none") add("No mides de dónde llegan tus clientes. Sin ese dato no sabes qué canal funciona.", "critical", 1);
  if (answers.marketing.segmentClarity === "none") add("No tienes definido a qué cliente te diriges.", "critical", 1);
  if (answers.marketing.monthlyLeads === "0-5") add("Te llegan pocas consultas nuevas: cinco al mes o menos.", "critical", 1);
  if (answers.marketing.contentStrategy === "none") add("No publicas contenido propio sobre lo que haces.", "medium", 4);
  if (answers.marketing.emailMarketing === "none") add("No escribes a tus clientes y contactos por correo.", "medium", 5);

  // --- Sales
  if (answers.sales.leadTool === "manual" || answers.sales.leadTool === "spreadsheet") add("Llevas las oportunidades a mano. Alguna se puede quedar sin respuesta.", "high", 2);
  if (answers.sales.responseTime === "24-48h" || answers.sales.responseTime === "mas-48h") add("Tardas un día o más en contestar una consulta.", "high", 3);
  if (answers.sales.conversionTracking === "none") add("No mides en qué paso se pierden las ventas.", "high", 3);
  if (answers.sales.forecastLevel === "none") add("No haces previsión de ventas.", "medium", 4);
  if (!answers.sales.conversionRateKnown) add("No sabes qué parte de las consultas acaba en venta.", "medium", 4);

  // --- Operations
  if (answers.operations.automationLevel === "ninguna" && answers.operations.repetitionLevel === "alto") add("La mayor parte del trabajo se repite y nada está automatizado.", "critical", 1);
  else if (answers.operations.automationLevel === "ninguna") add("No tienes ninguna tarea automatizada.", "high", 3);
  if (answers.operations.errorRate === "frecuente") add("Los errores son frecuentes y afectan a la entrega.", "high", 2);
  if (!answers.operations.processDocumentation) add("Los procesos no están escritos. Dependen de lo que sabe cada persona.", "medium", 4);
  if (answers.operations.deliveryConsistency === "variable") add("Hay retrasos frecuentes en las entregas.", "high", 3);

  // --- Customers
  if (answers.customers.retentionTracking === "none") add("No sabes cuántos clientes repiten y cuántos se van.", "high", 3);
  if (answers.customers.feedbackLoop === "none") add("No preguntas a tus clientes si están satisfechos.", "high", 3);
  if (answers.customers.ltvKnown === false) add("No sabes cuánto te compra un cliente en total.", "medium", 4);
  if (answers.customers.referralProgram === "none") add("No pides a tus clientes que te recomienden.", "medium", 5);
  if (answers.customers.supportResponseTime === "weeks") add("Un cliente con un problema espera semanas o no sabe cuánto va a esperar.", "critical", 1);

  // --- Data
  if (answers.data.kpiUsage === "none") add("No tienes indicadores para saber cómo va el negocio.", "critical", 1);
  if (answers.data.reportingFrequency === "nunca") add("No revisas los números en una fecha fija.", "high", 2);
  if (answers.data.aiToolsUsage === "none" && scores.data < 40) add("No has probado la inteligencia artificial en ninguna tarea.", "medium", 4);
  if (!answers.data.dashboardExists) add("La información está repartida. No hay un panel donde verla junta.", "medium", 4);

  // --- Finance
  if (answers.finance.marginVisibility === "unknown") add("No conoces el margen de cada producto o servicio.", "critical", 1);
  if (answers.finance.cashflowControl === "none") add("No llevas control de caja. Un negocio rentable también puede quedarse sin dinero en la cuenta.", "critical", 1);
  if (answers.finance.profitPerClientKnown === false) add("No sabes cuánto ganas con cada cliente.", "high", 3);
  if (answers.finance.financialForecasting === "none") add("No tienes previsión de ingresos y gastos.", "high", 3);

  // --- Risk
  const riskCount = Object.values(answers.risk).filter(done => !done).length;
  if (riskCount >= 4) add(`Faltan ${riskCount} de los 6 controles básicos de seguridad.`, "critical", 1);
  else if (!answers.risk.rgpdBasics) add("Falta lo básico de protección de datos: política de privacidad, cookies y formularios.", "high", 2);
  else if (!answers.risk.backups) add("Las copias de seguridad no son automáticas o no has comprobado que se recuperan.", "medium", 4);
  else if (!answers.risk.accessControl) add("Falta el control de accesos: permisos por persona y doble verificación.", "medium", 4);

  return items
    .sort((a, b) => a.priority - b.priority)
    .map(({ text, severity }) => ({ text, severity }));
}

// ── Quick wins ─────────────────────────────────────────────────────────────────

function buildQuickWins(answers: AuditAnswers): QuickWin[] {
  const items: Array<QuickWin & { priority: number }> = [];

  const add = (text: string, timeframe: string, effort: QuickWin["effort"], impact: QuickWin["impact"], priority: number) => {
    items.push({ text, timeframe, effort, impact, priority });
  };

  if (answers.digital.websiteStatus === "none") add("Publica una página con lo que ofreces, para quién es y cómo contactar.", "1 semana", "medium", "high", 1);
  else if (!answers.digital.ctaClarity || answers.digital.websiteStatus === "basic") add("Reescribe el titular de tu web y deja un solo botón principal.", "2–3 días", "low", "high", 1);
  if (answers.marketing.tracking === "none") add("Instala una herramienta de analítica y mide tres acciones: llamadas, formularios y ventas.", "3 días", "low", "high", 1);
  if (answers.marketing.segmentClarity === "none") add("Describe a tu cliente ideal en una página: quién es, qué necesita y por dónde llega.", "1 día", "low", "high", 1);
  if (answers.sales.leadTool === "manual" || answers.sales.leadTool === "spreadsheet") add("Pasa tus oportunidades a un CRM sencillo y define sus etapas.", "3 días", "low", "high", 1);
  if (answers.risk.backups === false || answers.risk.accessControl === false) add("Activa las copias de seguridad, comprueba que se recuperan y revisa quién tiene acceso a qué.", "1 día", "low", "high", 1);
  if (answers.finance.marginVisibility === "unknown") add("Calcula el margen de cada producto o servicio en una hoja de cálculo.", "2 días", "low", "high", 1);
  if (answers.data.kpiUsage === "none") add("Elige cinco indicadores y revísalos cada semana.", "2 días", "low", "high", 2);
  if (answers.customers.feedbackLoop === "none") add("Envía una encuesta de dos preguntas al cerrar cada venta o proyecto.", "1 día", "low", "high", 2);
  if (answers.marketing.emailMarketing === "none") add("Prepara tres correos de bienvenida para los contactos nuevos.", "4 días", "medium", "medium", 2);
  if (!answers.risk.rgpdBasics) add("Revisa la política de privacidad, el aviso de cookies y los formularios.", "2 días", "low", "high", 2);
  if (answers.sales.responseTime === "24-48h" || answers.sales.responseTime === "mas-48h") add("Escribe respuestas tipo y fija un plazo para contestar cada consulta.", "1 día", "low", "high", 2);
  if (answers.operations.repetitionLevel === "alto" && answers.operations.automationLevel === "ninguna") add("Elige la tarea manual que más se repite y automatízala.", "5 días", "medium", "high", 2);
  if (answers.finance.cashflowControl === "none") add("Haz una previsión de caja a 90 días con tus entradas y salidas fijas.", "2 días", "low", "high", 2);
  if (!answers.customers.complaintResolution) add("Decide quién atiende una queja, con qué pasos y en qué plazo.", "1 día", "low", "medium", 3);
  if (answers.digital.googlePresence === false) add("Completa tu ficha de Google con fotos y horario, y contesta las reseñas.", "2 días", "low", "high", 3);

  const fallbacks: QuickWin[] = [
    { text: "Pregunta a tus tres últimos clientes cómo te encontraron.", timeframe: "2 días", effort: "low", impact: "medium" },
    { text: "Dibuja las etapas de una venta, desde la consulta hasta el cobro.", timeframe: "1 día", effort: "low", impact: "medium" },
    { text: "Reserva media hora a la semana para revisar tus indicadores.", timeframe: "Cada semana", effort: "low", impact: "medium" },
  ];
  let fi = 0;
  while (items.length < 5 && fi < fallbacks.length) {
    items.push({ ...fallbacks[fi]!, priority: 10 });
    fi++;
  }

  return items
    .sort((a, b) => a.priority - b.priority)
    .map(({ text, timeframe, effort, impact }) => ({ text, timeframe, effort, impact }));
}

// ── Opportunities ──────────────────────────────────────────────────────────────

function buildOpportunities(answers: AuditAnswers, scores: AuditScores): Opportunity[] {
  const candidates: Array<Opportunity & { weight: number }> = [];

  const add = (weight: number, opp: Opportunity) => candidates.push({ weight, ...opp });

  if (scores.acquisition < 45)
    add(10, { title: "Captación constante", description: "Define a qué cliente te diriges, mide de dónde llega y concentra el esfuerzo en el canal que mejor funciona.", estimatedImpact: "Más consultas de clientes que encajan", timeframe: "45–60 días" });

  if (scores.digital < 45 && (answers.vertical === "local" || answers.vertical === "ecommerce" || answers.vertical === "restaurante"))
    add(9, { title: "Que te encuentren en internet", description: "Ten una web clara, completa tu ficha de Google y trabaja las búsquedas que hacen tus clientes.", estimatedImpact: "Más visitas sin depender solo de anuncios", timeframe: "60–90 días" });

  if (answers.operations.automationLevel === "ninguna" && answers.operations.repetitionLevel !== "bajo")
    add(9, { title: "Automatizar lo que se repite", description: "Elige las tareas que más tiempo consumen y deja que las haga un programa.", estimatedImpact: "Menos horas de trabajo repetido y menos errores", timeframe: "30–45 días" });

  if (scores.customers < 45)
    add(8, { title: "Cuidar a los clientes que ya tienes", description: "Pregúntales si están satisfechos, contesta antes y pídeles que te recomienden.", estimatedImpact: "Más clientes que repiten", timeframe: "60–90 días" });

  if (answers.data.aiToolsUsage === "none" || answers.data.aiToolsUsage === "casual")
    add(8, { title: "Inteligencia artificial en tareas concretas", description: "Pruébala en algo que puedas medir, como clasificar correos o preparar un informe. Amplíala solo si ahorra tiempo.", estimatedImpact: "Menos tiempo en tareas de escritorio", timeframe: "30–60 días" });

  if (scores.finance < 45)
    add(9, { title: "Control de márgenes y precios", description: "Calcula lo que ganas con cada cliente, revisa la caja cada semana y ajusta los precios con esos datos.", estimatedImpact: "Precios apoyados en tu margen real", timeframe: "30–60 días" });

  if (scores.sales < 45)
    add(9, { title: "Un proceso de venta claro", description: "Usa un CRM, define las etapas y mide en cuál se pierden las oportunidades.", estimatedImpact: "Menos oportunidades perdidas por el camino", timeframe: "30–60 días" });

  if (answers.marketing.emailMarketing === "none")
    add(7, { title: "Una lista de contactos propia", description: "Reúne los correos de tus clientes con su permiso y escríbeles cuando tengas algo útil que contar.", estimatedImpact: "Un canal directo que no depende de otras plataformas", timeframe: "30–45 días" });

  if (answers.operations.deliveryConsistency === "variable" && (answers.vertical === "clinica" || answers.vertical === "despacho"))
    add(8, { title: "Entregas en plazo", description: "Escribe los pasos del servicio y revisa cada entrega antes de que salga.", estimatedImpact: "Menos retrasos y menos correcciones", timeframe: "30–60 días" });

  return candidates
    .sort((a, b) => b.weight - a.weight)
    .slice(0, 3)
    .map(({ title, description, estimatedImpact, timeframe }) => ({ title, description, estimatedImpact, timeframe }));
}

// ── Roadmap ────────────────────────────────────────────────────────────────────

function buildRoadmap(answers: AuditAnswers, scores: AuditScores, nextWins: QuickWin[]): RoadmapPhase[] {
  const phase1Tasks: string[] = ["Termina los primeros pasos de este informe.", ...nextWins.map(q => q.text)];
  const phase2Tasks: string[] = [];
  const phase3Tasks: string[] = [];

  // Phase 2 — Systems (31-60 days)
  if (answers.operations.automationLevel === "ninguna") phase2Tasks.push("Automatiza las tres tareas que más se repiten.");
  if (answers.marketing.emailMarketing === "none") phase2Tasks.push("Escribe a tus contactos una vez al mes con algo útil.");
  if (answers.customers.feedbackLoop === "none") phase2Tasks.push("Lee las respuestas de la encuesta y corrige lo que más se repita.");
  if (!answers.operations.processDocumentation) phase2Tasks.push("Escribe los pasos de tus cinco procesos más importantes.");
  if (answers.sales.forecastLevel === "none") phase2Tasks.push("Haz una previsión de ventas cada mes.");
  if (answers.data.aiToolsUsage === "none") phase2Tasks.push("Prueba la inteligencia artificial en una tarea y mide el resultado.");
  phase2Tasks.push(
    "Mira en qué paso se pierden más clientes y mejora solo ese.",
    "Apunta durante una semana qué tareas te quitan más tiempo.",
    "Revisa el resultado del primer mes y corrige lo que no funcione.",
  );

  // Phase 3 — Review & extend (61-90 days)
  if (scores.data < 55) phase3Tasks.push("Reúne tus indicadores en un panel que se actualice solo.");
  if (answers.customers.referralProgram === "none") phase3Tasks.push("Pide a los clientes satisfechos que te recomienden.");
  if (answers.finance.pricingReview === "no-review") phase3Tasks.push("Revisa tus precios con el margen real delante.");
  if (scores.acquisition < 60) phase3Tasks.push("Dedica más esfuerzo al canal que mejor funciona y prueba un segundo.");
  if (answers.operations.deliveryConsistency !== "always") phase3Tasks.push("Fija plazos de entrega y avisa antes de que uno se retrase.");
  phase3Tasks.push(
    "Compara tus indicadores con los del primer día.",
    "Repite este análisis y compara la puntuación.",
    "Decide los objetivos de los tres meses siguientes.",
  );

  return [
    { title: "Días 1 a 30", goal: "Medir, ordenar lo básico y resolver lo urgente.", tasks: phase1Tasks.slice(0, 4) },
    { title: "Días 31 a 60", goal: "Mejorar la forma de trabajar y quitar tareas repetidas.", tasks: phase2Tasks.slice(0, 4) },
    { title: "Días 61 a 90", goal: "Revisar los resultados y ampliar lo que funciona.", tasks: phase3Tasks.slice(0, 4) },
  ];
}

// ── Impact matrix ──────────────────────────────────────────────────────────────

function buildImpactMatrix(answers: AuditAnswers, quickWins: QuickWin[]): AuditReport["impactMatrix"] {
  const highImpactLowEffort = quickWins.filter(q => q.impact === "high" && q.effort === "low").map(q => q.text);
  const highImpactHighEffort: string[] = [];
  if (answers.operations.automationLevel === "ninguna" && answers.operations.repetitionLevel === "alto") highImpactHighEffort.push("Automatiza el proceso completo, de la consulta a la entrega.");
  if (answers.sales.leadTool !== "integrated") highImpactHighEffort.push("Conecta el CRM con el resto de tus herramientas.");
  if (!answers.data.dashboardExists) highImpactHighEffort.push("Monta un panel con tus indicadores al día.");

  const groups: AuditReport["impactMatrix"] = [
    { label: "Mucho impacto, poco esfuerzo", color: "green", items: highImpactLowEffort.slice(0, 3) },
    { label: "Mucho impacto, más esfuerzo", color: "blue", items: highImpactHighEffort },
    { label: "Poco impacto, poco esfuerzo", color: "amber", items: ["Unifica las firmas y las plantillas de correo.", "Ordena las carpetas compartidas."] },
    { label: "Evítalo por ahora", color: "red", items: ["Comprar una herramienta sin saber qué problema resuelve.", "Cambiar de programa sin un plan para mover los datos."] },
  ];
  return groups.filter(group => group.items.length > 0);
}
