"use client";

import React, { useCallback, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "@/components/common/Button";
import { useCookieConsent } from "@/components/cookies/CookieConsentProvider";
import { Counter, MotionRoot } from "@/components/experience/motion";
import { CONTACT } from "@/config/contact";
import { trackEvent } from "@/lib/analytics";
import {
  AREA_LABELS,
  AUDIT_AREAS,
  GOAL_LABELS,
  LEVEL_LABELS,
  VERTICAL_LABELS,
  auditSubmissionSchema,
  calculateAuditResult,
  scoreBucket,
  type AuditAnswers,
  type AuditContact,
  type AuditGoal,
  type AuditResult,
  type AuditVertical,
  type WeakPoint,
  type Opportunity,
} from "@/lib/labs/audit";
// @react-pdf/renderer (pdfkit + yoga-layout, ~526 kB gz) se carga bajo demanda dentro
// de handlePdfDownload: sólo lo descarga quien pulsa "Descargar en PDF".

// ── Step definitions ───────────────────────────────────────────────────────────

const STEPS = [
  { title: "Tu negocio",            text: "Elige una opción en cada grupo. El sector decide cuánto pesa cada área en la puntuación." },
  { title: AREA_LABELS.digital,     text: "Tu web, tu sitio en Google y tu marca. Cada pregunta trae una respuesta marcada. Cámbiala si no es la tuya." },
  { title: AREA_LABELS.acquisition, text: "Cómo te llegan los clientes nuevos y cuántos son." },
  { title: AREA_LABELS.sales,       text: "Qué pasa desde la primera consulta hasta el cobro." },
  { title: AREA_LABELS.operations,  text: "Cómo se hace el trabajo, qué se repite y qué falla." },
  { title: AREA_LABELS.customers,   text: "Cómo cuidas a los clientes que ya tienes." },
  { title: AREA_LABELS.data,        text: "Qué números miras y cómo decides." },
  { title: AREA_LABELS.finance,     text: "Márgenes, caja y precios." },
  { title: AREA_LABELS.risk,        text: "Copias, accesos y protección de datos." },
  { title: "Tu informe",            text: "Ya puedes ver el resultado y descargarlo en PDF. No hace falta que dejes tus datos." },
];
const CONTACT_STEP = STEPS.length - 1;
const RESULT_STEP = STEPS.length;

// ── Vertical / Goal options ───────────────────────────────────────────────────

const VERTICAL_CONFIG: Array<{ value: AuditVertical; desc: string }> = [
  { value: "local",        desc: "Comercio o servicio que vive de su zona" },
  { value: "ecommerce",    desc: "Venta por internet, pedidos y envíos" },
  { value: "despacho",     desc: "Abogados, asesorías y consultoras" },
  { value: "clinica",      desc: "Centros médicos, dentales o de fisioterapia" },
  { value: "restaurante",  desc: "Restaurantes, bares y hostelería" },
  { value: "saas",         desc: "Programas, aplicaciones y productos digitales" },
  { value: "inmobiliaria", desc: "Agencias, promotoras y gestión de inmuebles" },
  { value: "educacion",    desc: "Academias, formación y cursos en línea" },
];

const GOAL_CONFIG: Array<{ value: AuditGoal; desc: string }> = [
  { value: "captar-leads",    desc: "Que pregunte más gente por lo que ofreces" },
  { value: "vender-mas",      desc: "Cerrar más ventas o de más importe" },
  { value: "ahorrar-tiempo",  desc: "Quitar tareas manuales" },
  { value: "reducir-errores", desc: "Menos fallos y menos trabajo repetido" },
  { value: "mejorar-control", desc: "Ver cómo va el negocio y decidir con datos" },
  { value: "escalar",         desc: "Atender a más clientes sin que los costes suban igual" },
  { value: "digitalizar",     desc: "Pasar del papel y las hojas sueltas a un sistema" },
];

// ── Radar chart ───────────────────────────────────────────────────────────────

function radarPt(score: number, i: number, n: number, r: number, cx: number, cy: number) {
  const angle = (i / n) * 2 * Math.PI - Math.PI / 2;
  return { x: cx + (score / 100) * r * Math.cos(angle), y: cy + (score / 100) * r * Math.sin(angle) };
}

/** `answered`: cuántas áreas están ya contestadas. Las demás se quedan a cero. */
function RadarChart({ result, answered = AUDIT_AREAS.length }: { result: AuditResult; answered?: number }) {
  const n = AUDIT_AREAS.length;
  const cx = 80, cy = 82, r = 52, lr = 70;
  const toPoly = (vals: number[]) => vals.map((s, i) => { const p = radarPt(s, i, n, r, cx, cy); return `${p.x},${p.y}`; }).join(" ");
  const gridLines = [25, 50, 75, 100];
  const benchVals = AUDIT_AREAS.map(a => result.report.benchmarks[a]);
  const scoreVals = AUDIT_AREAS.map((a, i) => (i < answered ? result.scores[a] : 0));
  // Colores con las variables del tema: el radar se lee en Día y en Noche.
  // El viewBox deja margen a los rótulos: con «0 0 160 164» los laterales (Finanzas, Ventas) salían cortados.
  // Al ser más ancho todo se dibuja más pequeño, así que el cuerpo de los rótulos sube de 7.5 a 9.5 para leerse igual.
  return (
    <svg viewBox="-22 -5 204 174" className="mx-auto w-full max-w-64" aria-hidden>
      {gridLines.map(g => <polygon key={g} points={toPoly(Array(n).fill(g))} fill="none" stroke="var(--line)" strokeWidth="0.7" />)}
      {AUDIT_AREAS.map((_, i) => { const p = radarPt(100, i, n, r, cx, cy); return <line key={i} x1={cx} y1={cy} x2={p.x} y2={p.y} stroke="var(--line)" strokeWidth="0.7" />; })}
      <polygon points={toPoly(benchVals)} fill="none" stroke="var(--line-strong)" strokeWidth="1" strokeDasharray="2,2" />
      <polygon points={toPoly(scoreVals)} fill="var(--brand)" fillOpacity="0.12" stroke="var(--brand)" strokeWidth="1.5" />
      {scoreVals.map((s, i) => { const p = radarPt(s, i, n, r, cx, cy); return <circle key={i} cx={p.x} cy={p.y} r={s > 0 ? 2.5 : 0} fill="var(--brand)" />; })}
      {AUDIT_AREAS.map((a, i) => {
        const p = radarPt(115, i, n, lr, cx, cy);
        return (
          <text key={a} x={p.x} y={p.y} textAnchor="middle" dominantBaseline="middle"
            fontSize="9.5" fill="var(--mute)" fontFamily="system-ui,sans-serif" fontWeight="500">
            {AREA_LABELS[a]}
          </text>
        );
      })}
    </svg>
  );
}

// ── Form components ────────────────────────────────────────────────────────────

const FIELD_LABEL = "block text-sm font-medium text-ink";
const FIELD_HINT  = "text-[13px] leading-snug text-mute";
const FIELD_CTRL  = "w-full border border-line-strong bg-page px-3 py-2.5 text-sm text-ink";
const FIELD_ERROR = "text-[13px] leading-snug text-danger";
// En línea a propósito: la regla global de los campos (sin capa) gana a border-danger.
const ERROR_BORDER = { borderColor: "var(--danger)" } as const;
// El campo de la tarjeta está oculto a la vista: el foco del teclado se dibuja en la tarjeta entera.
const CARD_FOCUS = "has-focus-visible:ring-2 has-focus-visible:ring-brand/70 has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-page";

function RadioGroup({ id, legend, error, children }: { id: string; legend: string; error: string | false; children: React.ReactNode }) {
  return (
    <fieldset className="min-w-0" aria-describedby={error ? `${id}-error` : undefined}>
      <legend className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-mute">{legend}</legend>
      {error && <p id={`${id}-error`} className={`${FIELD_ERROR} mb-3`}>{error}</p>}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">{children}</div>
    </fieldset>
  );
}

type RadioCardProps = {
  name: string; value: string; checked: boolean; onChange: () => void;
  title: string; description: string;
};
function RadioCard({ name, value, checked, onChange, title, description }: RadioCardProps) {
  return (
    <label className={`relative flex cursor-pointer items-start gap-3 border p-4 text-sm transition-colors ${CARD_FOCUS} ${
      checked
        ? "border-ink bg-surface"
        : "border-line bg-page hover:border-line-strong"
    }`}>
      <input type="radio" name={name} value={value} checked={checked} onChange={onChange} required className="sr-only" />
      <span aria-hidden className={`mt-1 h-2 w-2 flex-none ${checked ? "bg-brand" : "bg-line-strong"}`} />
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-medium leading-snug text-ink">{title}</span>
        <span className="mt-1 block text-[13px] leading-snug text-mute">{description}</span>
      </span>
    </label>
  );
}

type SelectFieldProps = { id: string; label: string; hint?: string; value: string; onChange: (v: string) => void; options: ReadonlyArray<{ value: string; label: string }> };
function SelectField({ id, label, hint, value, onChange, options }: SelectFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className={FIELD_LABEL}>{label}</label>
      {hint && <p id={`${id}-hint`} className={FIELD_HINT}>{hint}</p>}
      <div className="relative mt-auto">
        <select id={id} value={value} onChange={e => onChange(e.target.value)} aria-describedby={hint ? `${id}-hint` : undefined}
          className={`${FIELD_CTRL} appearance-none pr-9`}>
          {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-mute">
          <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden><path d="m6 8 4 4 4-4" /></svg>
        </span>
      </div>
    </div>
  );
}

type ToggleCardProps = { label: string; description: string; checked: boolean; onChange: () => void };
function ToggleCard({ label, description, checked, onChange }: ToggleCardProps) {
  return (
    <label className={`relative flex cursor-pointer items-center justify-between gap-4 border px-4 py-3.5 transition-colors ${CARD_FOCUS} ${
      checked ? "border-ink bg-surface" : "border-line bg-page hover:border-line-strong"
    }`}>
      <span className="min-w-0">
        <span className="block text-sm font-medium text-ink">{label}</span>
        <span className="mt-1 block text-[13px] leading-snug text-mute">{description}</span>
      </span>
      <span aria-hidden className={`relative h-5 w-9 flex-none rounded-full transition-colors duration-200 ${checked ? "bg-brand-600" : "bg-line-strong"}`}>
        <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-transform duration-200 ${checked ? "translate-x-4" : "translate-x-0.5"}`} />
      </span>
      <input type="checkbox" checked={checked} onChange={onChange} className="sr-only" />
    </label>
  );
}

type TextInputProps = { id: string; label: string; error?: string; value: string; onChange: (v: string) => void; placeholder: string; autoComplete: string; required?: boolean; inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"] };
function TextInput({ id, label, error, value, onChange, placeholder, autoComplete, required, inputMode = "text" }: TextInputProps) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className={FIELD_LABEL}>{label}</label>
      <input id={id} type="text" inputMode={inputMode} autoComplete={autoComplete} required={required} value={value} onChange={e => onChange(e.target.value)}
        placeholder={placeholder} aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-error` : undefined}
        className={FIELD_CTRL} style={error ? ERROR_BORDER : undefined} />
      {error && <p id={`${id}-error`} className={FIELD_ERROR}>{error}</p>}
    </div>
  );
}

type TextAreaInputProps = { id: string; label: string; hint: string; value: string; onChange: (v: string) => void; placeholder: string; maxLength: number };
function TextAreaInput({ id, label, hint, value, onChange, placeholder, maxLength }: TextAreaInputProps) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className={FIELD_LABEL}>{label}</label>
      <p id={`${id}-hint`} className={FIELD_HINT}>{hint}</p>
      <textarea id={id} value={value} onChange={e => onChange(e.target.value)} rows={3} maxLength={maxLength} placeholder={placeholder} aria-describedby={`${id}-hint`}
        className={`${FIELD_CTRL} resize-none`} />
    </div>
  );
}

// Entre 1024 y 1280 px la columna central es estrecha y el texto no cabe en dos columnas.
function SectionGrid({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">{children}</div>;
}

// ── Result components ──────────────────────────────────────────────────────────

function ScoreBar({ label, value, reference }: { label: string; value: number; reference: number }) {
  return (
    <li>
      <div className="mb-2 flex items-center justify-between gap-3">
        <span className="text-sm text-soft">{label}</span>
        <span className="text-sm font-semibold tabular-nums text-ink">{value}</span>
      </div>
      <div className="relative h-1.5 w-full overflow-hidden bg-line">
        <motion.div className="h-full bg-brand-600" initial={{ width: 0 }} animate={{ width: `${value}%` }} transition={{ duration: 0.7, ease: "easeOut" }} />
        <div className="absolute top-0 h-full w-px bg-ink" style={{ left: `${reference}%` }} />
      </div>
      <p className="mt-1.5 text-xs text-mute">Referencia orientativa: {reference}</p>
    </li>
  );
}

function SeverityBadge({ severity }: { severity: WeakPoint["severity"] }) {
  const cfg = {
    critical: { label: "Crítico", cls: "border-ink text-ink" },
    high:     { label: "Alto",    cls: "border-line-strong text-soft" },
    medium:   { label: "Medio",   cls: "border-line text-mute" },
  }[severity];
  return (
    <span className={`inline-flex flex-none items-center border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] ${cfg.cls}`}>
      {cfg.label}
    </span>
  );
}

function OpportunityCard({ opp, index }: { opp: Opportunity; index: number }) {
  return (
    <motion.li
      className="border border-line bg-page p-5"
      initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <p className="mb-3 text-sm font-medium tabular-nums text-faint">{String(index + 1).padStart(2, "0")}</p>
      <div className="mb-3 flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
        <h4 className="text-sm font-semibold leading-snug tracking-tight text-ink">{opp.title}</h4>
        <span className="whitespace-nowrap text-xs text-mute">{opp.timeframe}</span>
      </div>
      <p className="mb-4 text-[13px] leading-relaxed text-soft">{opp.description}</p>
      <div className="border-t border-line pt-3">
        <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">Qué mejora</p>
        <p className="text-sm font-semibold text-brand">{opp.estimatedImpact}</p>
      </div>
    </motion.li>
  );
}

// ── Draft type ────────────────────────────────────────────────────────────────

type AuditDraft = {
  vertical:        AuditVertical | "";
  goal:            AuditGoal    | "";
  companySize:     AuditAnswers["companySize"];
  yearsInBusiness: AuditAnswers["yearsInBusiness"];
  digital:         AuditAnswers["digital"];
  marketing:       AuditAnswers["marketing"];
  sales:           AuditAnswers["sales"];
  operations:      AuditAnswers["operations"];
  customers:       AuditAnswers["customers"];
  data:            AuditAnswers["data"];
  finance:         AuditAnswers["finance"];
  risk:            AuditAnswers["risk"];
  contact:         AuditContact;
};

type ContactErrors = Partial<Record<keyof AuditContact, string>>;

const initialDraft: AuditDraft = {
  vertical: "", goal: "", companySize: "2-5", yearsInBusiness: "1-3",
  digital: { websiteStatus: "basic", websiteSpeed: "ok", mobileOptimized: false, seoStrategy: "none", valuePropClarity: false, ctaClarity: false, brandConsistency: "none", googlePresence: false },
  marketing: { mainChannel: "boca-oreja", monthlyLeads: "0-5", contentStrategy: "none", paidAds: "none", emailMarketing: "none", tracking: "none", segmentClarity: "none" },
  sales: { leadTool: "manual", responseTime: "24-48h", followUp: "sin-proceso", conversionTracking: "none", conversionRateKnown: false, averageTicketKnown: false, forecastLevel: "none", salesTeamSize: "solo" },
  operations: { processDocumentation: false, repetitionLevel: "medio", automationLevel: "ninguna", errorRate: "ocasional", qualityControl: false, deliveryConsistency: "variable", bottleneck: "" },
  customers: { retentionTracking: "none", feedbackLoop: "none", supportResponseTime: "days", complaintResolution: false, ltvKnown: false, referralProgram: "none" },
  data: { kpiUsage: "none", reportingFrequency: "nunca", crmErp: "none", dashboardExists: false, aiToolsUsage: "none", decisionMaking: "gut" },
  finance: { marginVisibility: "unknown", cashflowControl: "none", pricingReview: "no-review", costStructureVisibility: "unknown", profitPerClientKnown: false, paymentTerms: "30d", financialForecasting: "none" },
  risk: { backups: false, accessControl: false, rgpdBasics: false, securityUpdates: false, incidentResponse: false, dataEncryption: false },
  contact: { wantsEmail: false, contactName: "", email: "", companyName: "", website: "", phone: "", consent: false },
};

function toAnswers(d: AuditDraft): AuditAnswers {
  return { vertical: d.vertical as AuditVertical, goal: d.goal as AuditGoal, companySize: d.companySize, yearsInBusiness: d.yearsInBusiness, digital: d.digital, marketing: d.marketing, sales: d.sales, operations: d.operations, customers: d.customers, data: d.data, finance: d.finance, risk: d.risk };
}

// ── Main component ─────────────────────────────────────────────────────────────

/** `pdfByEmail`: el servidor puede mandar el informe por correo. Si no puede, aquí no se ofrece. */
export default function AuditWizard({ pdfByEmail }: { pdfByEmail: boolean }) {
  const { preferences } = useCookieConsent();
  const wizardRef = useRef<HTMLDivElement>(null);
  const movedAt = useRef(0);
  const lastSent = useRef("");
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<AuditDraft>(initialDraft);
  const [choicesChecked, setChoicesChecked] = useState(false);
  const [contactErrors, setContactErrors] = useState<ContactErrors>({});
  const [submitStatus, setSubmitStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [pdfSent, setPdfSent] = useState(false);
  const [pdfStatus, setPdfStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  const verticalLabel = draft.vertical ? VERTICAL_LABELS[draft.vertical] : "Sin elegir";
  const goalLabel     = draft.goal     ? GOAL_LABELS[draft.goal]         : "Sin elegir";
  const progress      = Math.round((step / RESULT_STEP) * 100);
  const result        = useMemo(() => (draft.vertical ? calculateAuditResult(toAnswers(draft)) : null), [draft]);
  const errorMessage  = choicesChecked && !(draft.vertical && draft.goal)
    ? "Elige una opción en cada grupo."
    : draft.contact.wantsEmail && Object.values(contactErrors).some(Boolean)
    ? "Revisa los campos marcados."
    : "";

  // Al corregir un campo del contacto se retira su aviso.
  function setContact<K extends keyof AuditContact>(key: K, value: AuditContact[K]) {
    setDraft(p => ({ ...p, contact: { ...p.contact, [key]: value } }));
    setContactErrors(p => ({ ...p, [key]: undefined }));
  }

  function goTo(target: number) {
    movedAt.current = performance.now();
    setChoicesChecked(false);
    setContactErrors({});
    setStep(target);
  }

  // El título se monta cuando ya ha salido el paso anterior: entonces recibe el foco y la vista sube al principio.
  const titleRef = useCallback((title: HTMLHeadingElement | null) => {
    if (!title || !movedAt.current) return;
    title.focus({ preventScroll: true });
    wizardRef.current?.scrollIntoView({ block: "start" });
  }, []);

  // El segundo clic de un doble clic caía ya en el paso nuevo: marcaba una casilla
  // o pulsaba «Repetir análisis», que sale donde estaba «Ver resultado».
  function ignoreDoubleClick(e: React.MouseEvent) {
    if (e.timeStamp - movedAt.current > 500) return;
    e.preventDefault();
    e.stopPropagation();
  }

  // Espera a que se pinten los avisos: el campo aún no está marcado y la vista se movería a medias.
  function focusField(selector: string) {
    setTimeout(() => {
      const field = wizardRef.current?.querySelector<HTMLElement>(selector);
      field?.focus({ preventScroll: true });
      field?.scrollIntoView({ block: "center" });
    }, 50);
  }

  function validate(): boolean {
    if (step === 0 && (!draft.vertical || !draft.goal)) {
      setChoicesChecked(true);
      focusField(draft.vertical ? '[name="goal"]' : '[name="vertical"]');
      return false;
    }
    if (step === CONTACT_STEP && draft.contact.wantsEmail) {
      const parsed = auditSubmissionSchema.shape.contact.safeParse(draft.contact);
      if (!parsed.success) {
        const found: ContactErrors = {};
        for (const issue of parsed.error.issues) found[issue.path[0] as keyof AuditContact] ??= issue.message;
        setContactErrors(found);
        focusField('[aria-invalid="true"]');
        return false;
      }
    }
    return true;
  }

  function goNext() {
    if (!validate()) return;
    if (step === CONTACT_STEP) submit();
    goTo(step + 1);
  }

  function restart() {
    setDraft(initialDraft);
    setPdfStatus("idle");
    goTo(0);
  }

  async function submit() {
    // Con la casilla de los datos apagada no se envía lo que se hubiera escrito antes.
    const contact = draft.contact.wantsEmail ? draft.contact : initialDraft.contact;
    const body = JSON.stringify({ ...toAnswers(draft), contact });
    if (body === lastSent.current) return; // volver atrás sin cambiar nada no lo envía otra vez
    lastSent.current = body;
    setSubmitStatus("saving");
    setPdfSent(false);
    setPdfStatus("idle");
    if (preferences.analytics && result) trackEvent("audit_completed", { vertical: draft.vertical, goal: draft.goal, score: result.scores.total, bucket: scoreBucket(result.scores.total) });
    let json: { ok?: boolean; pdfSent?: boolean } | null = null;
    try {
      const res = await fetch("/api/labs/analisis-gratis/submit", { method: "POST", headers: { "Content-Type": "application/json" }, body });
      json = await res.json();
    } catch { /* sin conexión o sin respuesta válida: se avisa abajo */ }
    if (body !== lastSent.current) return; // la respuesta es de un análisis anterior
    if (!json?.ok) lastSent.current = "";
    setSubmitStatus(json?.ok ? "saved" : "error");
    setPdfSent(json?.pdfSent === true);
  }

  async function handlePdfDownload() {
    if (!result || pdfStatus === "loading") return;
    setPdfStatus("loading");
    try {
      const [{ pdf }, { default: AuditReportPdf }] = await Promise.all([
        import("@react-pdf/renderer"),
        import("./AuditReportPdf"),
      ]);

      let logoSrc: string | undefined;
      try {
        const res = await fetch("/brand/logo-qubelia-512-dark.png");
        const buf = await res.arrayBuffer();
        const b64 = btoa(String.fromCharCode(...new Uint8Array(buf)));
        logoSrc = `data:image/png;base64,${b64}`;
      } catch { /* logo is optional — fallback to text */ }

      const blob = await pdf(
        <AuditReportPdf
          report={result.report}
          scores={result.scores}
          verticalLabel={verticalLabel}
          goalLabel={goalLabel}
          logoSrc={logoSrc}
        />
      ).toBlob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a"); a.href = url; a.download = "analisis-qubelia.pdf"; a.click();
      URL.revokeObjectURL(url);
      setPdfStatus("done");
    } catch (e) { console.error(e); setPdfStatus("error"); }
  }

  const { wantsEmail } = draft.contact;
  const submitMessage =
    submitStatus === "saved"
      ? !wantsEmail
        ? "Análisis recibido."
        : pdfSent
        ? "Análisis recibido. Te hemos enviado el PDF por correo."
        : pdfByEmail
        ? "Análisis recibido. No se ha podido enviar el PDF por correo. Descárgalo con este botón."
        : "Análisis recibido. Te respondemos en 24 horas laborables."
      : submitStatus === "error"
      ? wantsEmail
        ? <>No se han podido enviar tus datos. Escríbenos a <a href={`mailto:${CONTACT.email}`} className="font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-brand">{CONTACT.email}</a>.</>
        : "No se ha podido guardar el análisis. Tu resultado sigue aquí y puedes descargarlo."
      : "";

  // ── Render ───────────────────────────────────────────────────────────────────

  return (
    <MotionRoot>
    <div ref={wizardRef} className="grid scroll-mt-24 grid-cols-1 lg:grid-cols-[220px_1fr_200px] xl:grid-cols-[240px_1fr_220px] gap-6 xl:gap-8 items-start">

      {/* ── LEFT: Step tracker + Radar ───────────────────────────────── */}
      <aside aria-label="Progreso" className={`order-2 lg:order-none lg:sticky lg:top-24 space-y-6 ${step === RESULT_STEP ? "max-lg:hidden" : ""}`}>
        {/* Steps */}
        <div className="border border-line bg-page p-5">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">Progreso</p>
          <ol className="divide-y divide-line border-t border-line">
            {STEPS.map((s, i) => {
              const done = i < step;
              const active = i === step;
              return (
                <li key={s.title} aria-current={active ? "step" : undefined} className="flex items-center gap-3 py-2.5">
                  <span aria-hidden className={`flex h-5 w-5 flex-none items-center justify-center text-[10px] font-medium tabular-nums transition-colors ${
                    done ? "bg-ink text-page" : active ? "bg-brand-600 text-white" : "border border-line text-faint"
                  }`}>
                    {i + 1}
                  </span>
                  <span className={`text-xs leading-tight ${active ? "font-semibold text-ink" : done ? "text-soft" : "text-faint"}`}>{s.title}</span>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Live Radar */}
        {result && step < RESULT_STEP && (
          <div className="border border-line bg-page p-5">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">Tu puntuación</p>
            <RadarChart result={result} answered={step} />
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
              <div className="flex items-center gap-2"><span className="inline-block h-0.5 w-3 bg-brand" /><span className="text-[11px] text-mute">Tu negocio</span></div>
              <div className="flex items-center gap-2"><span className="inline-block w-3 border-t border-dashed border-line-strong" /><span className="text-[11px] text-mute">Referencia orientativa</span></div>
            </div>
          </div>
        )}
      </aside>

      {/* ── CENTER: Main form ─────────────────────────────────────────── */}
      <div className="order-1 lg:order-none min-w-0" onClickCapture={ignoreDoubleClick}>
        <div className="border border-line bg-page">
          {/* Progress bar */}
          <div className="h-1 bg-line">
            <motion.div className="h-full bg-brand-600" animate={{ width: `${progress}%` }} transition={{ duration: 0.4 }} />
          </div>

          <div className="p-6 space-y-6 sm:p-8">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={step} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>

                <div className="mb-6 border-b border-line pb-5">
                  <h2 ref={titleRef} tabIndex={-1} className="text-h3 outline-none">
                    {step < RESULT_STEP && (
                      <span className="mb-2 block font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">Paso {step + 1} de {STEPS.length}</span>
                    )}
                    {step < RESULT_STEP ? STEPS[step].title : "Tu resultado"}
                  </h2>
                  <p className="mt-2 text-[15px] leading-relaxed text-soft">{step < RESULT_STEP ? STEPS[step].text : `${verticalLabel} · ${goalLabel}`}</p>
                </div>

                {/* ── STEP 0: Perfil ──────────────────────────────────── */}
                {step === 0 && (
                  <div className="space-y-8">
                    <RadioGroup id="vertical" legend="Tipo de negocio" error={choicesChecked && !draft.vertical && "Elige tu tipo de negocio"}>
                      {VERTICAL_CONFIG.map(v => (
                        <RadioCard key={v.value} name="vertical" value={v.value} checked={draft.vertical === v.value}
                          onChange={() => setDraft(p => ({ ...p, vertical: v.value }))} title={VERTICAL_LABELS[v.value]} description={v.desc} />
                      ))}
                    </RadioGroup>
                    <RadioGroup id="goal" legend="Objetivo principal" error={choicesChecked && !draft.goal && "Elige tu objetivo principal"}>
                      {GOAL_CONFIG.map(g => (
                        <RadioCard key={g.value} name="goal" value={g.value} checked={draft.goal === g.value}
                          onChange={() => setDraft(p => ({ ...p, goal: g.value }))} title={GOAL_LABELS[g.value]} description={g.desc} />
                      ))}
                    </RadioGroup>
                    <SectionGrid>
                      <SelectField id="companySize" label="Personas en el equipo" value={draft.companySize}
                        onChange={v => setDraft(p => ({ ...p, companySize: v as AuditAnswers["companySize"] }))}
                        options={[{ value: "solo", label: "Solo yo" }, { value: "2-5", label: "De 2 a 5" }, { value: "6-20", label: "De 6 a 20" }, { value: "20+", label: "Más de 20" }]} />
                      <SelectField id="years" label="Años en marcha" value={draft.yearsInBusiness}
                        onChange={v => setDraft(p => ({ ...p, yearsInBusiness: v as AuditAnswers["yearsInBusiness"] }))}
                        options={[{ value: "menos-1", label: "Menos de 1" }, { value: "1-3", label: "De 1 a 3" }, { value: "3-10", label: "De 3 a 10" }, { value: "10+", label: "Más de 10" }]} />
                    </SectionGrid>
                  </div>
                )}

                {/* ── STEP 1: Presencia Digital ────────────────────────── */}
                {step === 1 && (
                  <div className="space-y-5">
                    <SectionGrid>
                      <SelectField id="webStatus" label="Estado de la web"
                        hint="Qué hace hoy tu web por tu negocio."
                        value={draft.digital.websiteStatus}
                        onChange={v => setDraft(p => ({ ...p, digital: { ...p.digital, websiteStatus: v as AuditAnswers["digital"]["websiteStatus"] } }))}
                        options={[{ value: "none", label: "Sin web" }, { value: "basic", label: "Básica, solo informa" }, { value: "ok", label: "Con formulario de contacto" }, { value: "optimized", label: "Medida y ajustada" }]} />
                      <SelectField id="webSpeed" label="Velocidad de carga"
                        hint="Cuánto tarda en verse la página principal en un móvil."
                        value={draft.digital.websiteSpeed}
                        onChange={v => setDraft(p => ({ ...p, digital: { ...p.digital, websiteSpeed: v as AuditAnswers["digital"]["websiteSpeed"] } }))}
                        options={[{ value: "slow", label: "Más de 3 segundos" }, { value: "ok", label: "Entre 1 y 3 segundos" }, { value: "fast", label: "Menos de 1 segundo" }]} />
                      <SelectField id="seoStrategy" label="Posicionamiento en buscadores"
                        hint="Si te llegan visitas desde Google sin pagar anuncios."
                        value={draft.digital.seoStrategy}
                        onChange={v => setDraft(p => ({ ...p, digital: { ...p.digital, seoStrategy: v as AuditAnswers["digital"]["seoStrategy"] } }))}
                        options={[{ value: "none", label: "No lo trabajo" }, { value: "basic", label: "Lo básico: títulos y textos" }, { value: "active", label: "Lo trabajo todo el año" }]} />
                      <SelectField id="brandConsistency" label="Coherencia de marca"
                        hint="Si el logo, los colores y el tono son iguales en todas partes."
                        value={draft.digital.brandConsistency}
                        onChange={v => setDraft(p => ({ ...p, digital: { ...p.digital, brandConsistency: v as AuditAnswers["digital"]["brandConsistency"] } }))}
                        options={[{ value: "none", label: "Cambia de un canal a otro" }, { value: "partial", label: "Coherente a medias" }, { value: "full", label: "Igual en todas partes" }]} />
                    </SectionGrid>
                    <div className="space-y-2.5">
                      <ToggleCard label="La web se usa bien en el móvil" description="Se lee sin ampliar y los botones se pulsan con el dedo."
                        checked={draft.digital.mobileOptimized} onChange={() => setDraft(p => ({ ...p, digital: { ...p.digital, mobileOptimized: !p.digital.mobileOptimized } }))} />
                      <ToggleCard label="Se entiende qué ofreces" description="Quien entra por primera vez sabe qué haces, para quién y por qué elegirte."
                        checked={draft.digital.valuePropClarity} onChange={() => setDraft(p => ({ ...p, digital: { ...p.digital, valuePropClarity: !p.digital.valuePropClarity } }))} />
                      <ToggleCard label="Hay un paso principal claro" description="La web pide una sola cosa: llamar, reservar, comprar o escribir."
                        checked={draft.digital.ctaClarity} onChange={() => setDraft(p => ({ ...p, digital: { ...p.digital, ctaClarity: !p.digital.ctaClarity } }))} />
                      <ToggleCard label="La ficha de Google está completa" description="Tiene fotos, horario y descripción al día, y contestas las reseñas."
                        checked={draft.digital.googlePresence} onChange={() => setDraft(p => ({ ...p, digital: { ...p.digital, googlePresence: !p.digital.googlePresence } }))} />
                    </div>
                  </div>
                )}

                {/* ── STEP 2: Marketing ────────────────────────────────── */}
                {step === 2 && (
                  <div className="space-y-5">
                    <SectionGrid>
                      <SelectField id="mainChannel" label="Canal principal"
                        hint="Por dónde llega la mayoría de tus clientes nuevos."
                        value={draft.marketing.mainChannel}
                        onChange={v => setDraft(p => ({ ...p, marketing: { ...p.marketing, mainChannel: v as AuditAnswers["marketing"]["mainChannel"] } }))}
                        options={[{ value: "boca-oreja", label: "Recomendaciones" }, { value: "rrss", label: "Redes sociales" }, { value: "seo", label: "Búsquedas en Google" }, { value: "ads", label: "Anuncios de pago" }, { value: "email", label: "Correo a mis contactos" }, { value: "marketplaces", label: "Portales y tiendas de otros" }, { value: "partners", label: "Acuerdos con empresas" }, { value: "otro", label: "Otro canal" }]} />
                      <SelectField id="monthlyLeads" label="Consultas nuevas al mes"
                        hint="Personas o empresas que preguntan por primera vez."
                        value={draft.marketing.monthlyLeads}
                        onChange={v => setDraft(p => ({ ...p, marketing: { ...p.marketing, monthlyLeads: v as AuditAnswers["marketing"]["monthlyLeads"] } }))}
                        options={[{ value: "0-5", label: "De 0 a 5" }, { value: "6-20", label: "De 6 a 20" }, { value: "21-50", label: "De 21 a 50" }, { value: "50+", label: "Más de 50" }]} />
                      <SelectField id="contentStrategy" label="Contenido propio"
                        hint="Blog, redes, vídeos o boletines."
                        value={draft.marketing.contentStrategy}
                        onChange={v => setDraft(p => ({ ...p, marketing: { ...p.marketing, contentStrategy: v as AuditAnswers["marketing"]["contentStrategy"] } }))}
                        options={[{ value: "none", label: "No publico" }, { value: "sporadic", label: "Publico de vez en cuando" }, { value: "planned", label: "Sigo un calendario" }, { value: "systematic", label: "Con calendario y medido" }]} />
                      <SelectField id="paidAds" label="Anuncios de pago"
                        hint="En buscadores, redes sociales o portales."
                        value={draft.marketing.paidAds}
                        onChange={v => setDraft(p => ({ ...p, marketing: { ...p.marketing, paidAds: v as AuditAnswers["marketing"]["paidAds"] } }))}
                        options={[{ value: "none", label: "No hago anuncios" }, { value: "testing", label: "Estoy probando" }, { value: "optimized", label: "Los mido y los ajusto" }]} />
                      <SelectField id="emailMarketing" label="Correo a clientes y contactos"
                        hint="Boletines, avisos o mensajes de bienvenida."
                        value={draft.marketing.emailMarketing}
                        onChange={v => setDraft(p => ({ ...p, marketing: { ...p.marketing, emailMarketing: v as AuditAnswers["marketing"]["emailMarketing"] } }))}
                        options={[{ value: "none", label: "No envío" }, { value: "newsletter", label: "Un boletín" }, { value: "automated", label: "Correos automáticos" }]} />
                      <SelectField id="tracking" label="Medición"
                        hint="Si sabes qué canal te trae clientes y cuál no."
                        value={draft.marketing.tracking}
                        onChange={v => setDraft(p => ({ ...p, marketing: { ...p.marketing, tracking: v as AuditAnswers["marketing"]["tracking"] } }))}
                        options={[{ value: "none", label: "No mido nada" }, { value: "basic", label: "Solo cuento visitas" }, { value: "events", label: "Mido contactos y ventas" }]} />
                      <SelectField id="segmentClarity" label="Cliente ideal"
                        hint="Si tienes claro a quién te diriges y por qué te elige."
                        value={draft.marketing.segmentClarity}
                        onChange={v => setDraft(p => ({ ...p, marketing: { ...p.marketing, segmentClarity: v as AuditAnswers["marketing"]["segmentClarity"] } }))}
                        options={[{ value: "none", label: "Sin definir" }, { value: "basic", label: "Definido por intuición" }, { value: "defined", label: "Escrito y con datos" }]} />
                    </SectionGrid>
                  </div>
                )}

                {/* ── STEP 3: Ventas ───────────────────────────────────── */}
                {step === 3 && (
                  <div className="space-y-5">
                    <SectionGrid>
                      <SelectField id="leadTool" label="Dónde apuntas las oportunidades"
                        hint="El sitio donde miras en qué punto está cada venta."
                        value={draft.sales.leadTool}
                        onChange={v => setDraft(p => ({ ...p, sales: { ...p.sales, leadTool: v as AuditAnswers["sales"]["leadTool"] } }))}
                        options={[{ value: "manual", label: "En mensajes y correos" }, { value: "spreadsheet", label: "En una hoja de cálculo" }, { value: "crm", label: "En un CRM" }, { value: "integrated", label: "En un CRM conectado" }]} />
                      <SelectField id="responseTime" label="Cuánto tardas en contestar"
                        hint="De media, a una consulta nueva."
                        value={draft.sales.responseTime}
                        onChange={v => setDraft(p => ({ ...p, sales: { ...p.sales, responseTime: v as AuditAnswers["sales"]["responseTime"] } }))}
                        options={[{ value: "menos-1h", label: "Menos de 1 hora" }, { value: "mismo-dia", label: "El mismo día" }, { value: "24-48h", label: "De 1 a 2 días" }, { value: "mas-48h", label: "Más de 2 días" }]} />
                      <SelectField id="followUp" label="Seguimiento de las oportunidades"
                        hint="Qué pasa cuando el cliente no contesta."
                        value={draft.sales.followUp}
                        onChange={v => setDraft(p => ({ ...p, sales: { ...p.sales, followUp: v as AuditAnswers["sales"]["followUp"] } }))}
                        options={[{ value: "sin-proceso", label: "Depende del día" }, { value: "basico", label: "Me pongo recordatorios" }, { value: "regular", label: "Se revisa cada semana" }, { value: "automatizado", label: "Se avisa solo" }]} />
                      <SelectField id="conversionTracking" label="Medición de las ventas"
                        hint="Si sabes en qué paso se pierden más oportunidades."
                        value={draft.sales.conversionTracking}
                        onChange={v => setDraft(p => ({ ...p, sales: { ...p.sales, conversionTracking: v as AuditAnswers["sales"]["conversionTracking"] } }))}
                        options={[{ value: "none", label: "No se mide" }, { value: "basic", label: "Solo las ventas cerradas" }, { value: "optimized", label: "Paso a paso" }]} />
                      <SelectField id="forecastLevel" label="Previsión de ventas"
                        hint="Si calculas cuánto vas a facturar los próximos meses."
                        value={draft.sales.forecastLevel}
                        onChange={v => setDraft(p => ({ ...p, sales: { ...p.sales, forecastLevel: v as AuditAnswers["sales"]["forecastLevel"] } }))}
                        options={[{ value: "none", label: "No la hago" }, { value: "basic", label: "Una estimación al mes" }, { value: "defined", label: "Con objetivos y escenarios" }]} />
                      <SelectField id="salesTeam" label="Quién vende"
                        hint="Personas que se dedican a vender."
                        value={draft.sales.salesTeamSize}
                        onChange={v => setDraft(p => ({ ...p, sales: { ...p.sales, salesTeamSize: v as AuditAnswers["sales"]["salesTeamSize"] } }))}
                        options={[{ value: "solo", label: "Solo yo" }, { value: "1-3", label: "De 1 a 3 personas" }, { value: "4+", label: "4 personas o más" }]} />
                    </SectionGrid>
                    <div className="space-y-2.5">
                      <ToggleCard label="Sabes qué parte de las consultas acaba en venta" description="Por ejemplo, dos de cada diez."
                        checked={draft.sales.conversionRateKnown} onChange={() => setDraft(p => ({ ...p, sales: { ...p.sales, conversionRateKnown: !p.sales.conversionRateKnown } }))} />
                      <ToggleCard label="Sabes cuánto gasta de media un cliente nuevo" description="El importe medio de la primera compra o del primer proyecto."
                        checked={draft.sales.averageTicketKnown} onChange={() => setDraft(p => ({ ...p, sales: { ...p.sales, averageTicketKnown: !p.sales.averageTicketKnown } }))} />
                    </div>
                  </div>
                )}

                {/* ── STEP 4: Operaciones ──────────────────────────────── */}
                {step === 4 && (
                  <div className="space-y-5">
                    <SectionGrid>
                      <SelectField id="repetition" label="Tareas repetitivas"
                        hint="Qué parte del trabajo diario es siempre igual."
                        value={draft.operations.repetitionLevel}
                        onChange={v => setDraft(p => ({ ...p, operations: { ...p.operations, repetitionLevel: v as AuditAnswers["operations"]["repetitionLevel"] } }))}
                        options={[{ value: "bajo", label: "Poca, casi todo cambia" }, { value: "medio", label: "Una parte" }, { value: "alto", label: "La mayor parte" }]} />
                      <SelectField id="automation" label="Automatización"
                        hint="Qué tareas se hacen solas hoy."
                        value={draft.operations.automationLevel}
                        onChange={v => setDraft(p => ({ ...p, operations: { ...p.operations, automationLevel: v as AuditAnswers["operations"]["automationLevel"] } }))}
                        options={[{ value: "ninguna", label: "Ninguna" }, { value: "no-code", label: "Algunas, con Zapier o Make" }, { value: "integraciones", label: "Programas conectados" }, { value: "custom", label: "Automatización a medida" }]} />
                      <SelectField id="errorRate" label="Errores en el trabajo"
                        hint="Entregas equivocadas, datos perdidos o tareas repetidas."
                        value={draft.operations.errorRate}
                        onChange={v => setDraft(p => ({ ...p, operations: { ...p.operations, errorRate: v as AuditAnswers["operations"]["errorRate"] } }))}
                        options={[{ value: "raro", label: "Casi nunca" }, { value: "ocasional", label: "De vez en cuando" }, { value: "frecuente", label: "A menudo" }]} />
                      <SelectField id="deliveryConsistency" label="Plazos de entrega"
                        hint="Si cumples lo que prometes al cliente."
                        value={draft.operations.deliveryConsistency}
                        onChange={v => setDraft(p => ({ ...p, operations: { ...p.operations, deliveryConsistency: v as AuditAnswers["operations"]["deliveryConsistency"] } }))}
                        options={[{ value: "variable", label: "Hay retrasos frecuentes" }, { value: "mostly", label: "Casi siempre se cumplen" }, { value: "always", label: "Siempre se cumplen" }]} />
                    </SectionGrid>
                    <div className="space-y-2.5">
                      <ToggleCard label="Los procesos importantes están escritos" description="Una persona nueva puede seguirlos sin preguntar."
                        checked={draft.operations.processDocumentation} onChange={() => setDraft(p => ({ ...p, operations: { ...p.operations, processDocumentation: !p.operations.processDocumentation } }))} />
                      <ToggleCard label="El trabajo se revisa antes de entregarlo" description="Hay una lista de comprobación o una segunda persona que lo mira."
                        checked={draft.operations.qualityControl} onChange={() => setDraft(p => ({ ...p, operations: { ...p.operations, qualityControl: !p.operations.qualityControl } }))} />
                    </div>
                    <TextAreaInput id="bottleneck" label="Qué es lo que más te frena (opcional)" value={draft.operations.bottleneck ?? ""}
                      onChange={v => setDraft(p => ({ ...p, operations: { ...p.operations, bottleneck: v } }))}
                      placeholder="Por ejemplo: tardamos dos días en preparar el informe de ventas." hint="Una frase, hasta 200 caracteres." maxLength={200} />
                  </div>
                )}

                {/* ── STEP 5: Clientes ─────────────────────────────────── */}
                {step === 5 && (
                  <div className="space-y-5">
                    <SectionGrid>
                      <SelectField id="retentionTracking" label="Clientes que repiten"
                        hint="Si sabes cuántos vuelven y cuántos no."
                        value={draft.customers.retentionTracking}
                        onChange={v => setDraft(p => ({ ...p, customers: { ...p.customers, retentionTracking: v as AuditAnswers["customers"]["retentionTracking"] } }))}
                        options={[{ value: "none", label: "No lo sé" }, { value: "basic", label: "Lo miro a veces" }, { value: "defined", label: "Lo mido por tipo de cliente" }]} />
                      <SelectField id="feedbackLoop" label="Opinión de los clientes"
                        hint="Si preguntas cómo ha ido al terminar."
                        value={draft.customers.feedbackLoop}
                        onChange={v => setDraft(p => ({ ...p, customers: { ...p.customers, feedbackLoop: v as AuditAnswers["customers"]["feedbackLoop"] } }))}
                        options={[{ value: "none", label: "No pregunto" }, { value: "sporadic", label: "A veces, de palabra" }, { value: "regular", label: "Siempre, con una encuesta" }]} />
                      <SelectField id="supportTime" label="Respuesta a un problema"
                        hint="Cuánto espera un cliente cuando algo falla."
                        value={draft.customers.supportResponseTime}
                        onChange={v => setDraft(p => ({ ...p, customers: { ...p.customers, supportResponseTime: v as AuditAnswers["customers"]["supportResponseTime"] } }))}
                        options={[{ value: "hours", label: "El mismo día" }, { value: "days", label: "1 o 2 días laborables" }, { value: "weeks", label: "Semanas, o sin plazo" }]} />
                      <SelectField id="referral" label="Recomendaciones"
                        hint="Si pides a los clientes contentos que te recomienden."
                        value={draft.customers.referralProgram}
                        onChange={v => setDraft(p => ({ ...p, customers: { ...p.customers, referralProgram: v as AuditAnswers["customers"]["referralProgram"] } }))}
                        options={[{ value: "none", label: "No las pido" }, { value: "informal", label: "Surgen solas" }, { value: "structured", label: "Las pido y las premio" }]} />
                    </SectionGrid>
                    <div className="space-y-2.5">
                      <ToggleCard label="Hay una forma fija de atender las quejas" description="Se sabe quién contesta y en qué plazo."
                        checked={draft.customers.complaintResolution} onChange={() => setDraft(p => ({ ...p, customers: { ...p.customers, complaintResolution: !p.customers.complaintResolution } }))} />
                      <ToggleCard label="Sabes cuánto te compra un cliente en total" description="La suma de sus compras mientras trabaja contigo."
                        checked={draft.customers.ltvKnown} onChange={() => setDraft(p => ({ ...p, customers: { ...p.customers, ltvKnown: !p.customers.ltvKnown } }))} />
                    </div>
                  </div>
                )}

                {/* ── STEP 6: Datos e IA ───────────────────────────────── */}
                {step === 6 && (
                  <div className="space-y-5">
                    <SectionGrid>
                      <SelectField id="kpiUsage" label="Indicadores del negocio"
                        hint="Los números que miras para saber si vas bien."
                        value={draft.data.kpiUsage}
                        onChange={v => setDraft(p => ({ ...p, data: { ...p.data, kpiUsage: v as AuditAnswers["data"]["kpiUsage"] } }))}
                        options={[{ value: "none", label: "No tengo" }, { value: "basic", label: "Algunos, sin orden" }, { value: "defined", label: "Definidos y revisados" }]} />
                      <SelectField id="reportingFreq" label="Revisión de los números"
                        hint="Cada cuánto miras cómo va el negocio."
                        value={draft.data.reportingFrequency}
                        onChange={v => setDraft(p => ({ ...p, data: { ...p.data, reportingFrequency: v as AuditAnswers["data"]["reportingFrequency"] } }))}
                        options={[{ value: "nunca", label: "Sin una fecha fija" }, { value: "mensual", label: "Cada mes" }, { value: "semanal", label: "Cada semana" }, { value: "diario", label: "Cada día" }]} />
                      <SelectField id="crmErp" label="Datos de clientes y pedidos"
                        hint="Dónde está guardada la información."
                        value={draft.data.crmErp}
                        onChange={v => setDraft(p => ({ ...p, data: { ...p.data, crmErp: v as AuditAnswers["data"]["crmErp"] } }))}
                        options={[{ value: "none", label: "Repartida, sin CRM ni ERP" }, { value: "crm", label: "En un CRM" }, { value: "erp", label: "En un ERP conectado" }]} />
                      <SelectField id="aiTools" label="Inteligencia artificial"
                        hint="Asistentes como ChatGPT, Copilot o Claude."
                        value={draft.data.aiToolsUsage}
                        onChange={v => setDraft(p => ({ ...p, data: { ...p.data, aiToolsUsage: v as AuditAnswers["data"]["aiToolsUsage"] } }))}
                        options={[{ value: "none", label: "No la uso" }, { value: "casual", label: "De vez en cuando" }, { value: "integrated", label: "En tareas de cada semana" }, { value: "custom", label: "Integrada a medida" }]} />
                      <SelectField id="decisionMaking" label="Cómo decides"
                        hint="Al invertir, contratar o cambiar de rumbo."
                        value={draft.data.decisionMaking}
                        onChange={v => setDraft(p => ({ ...p, data: { ...p.data, decisionMaking: v as AuditAnswers["data"]["decisionMaking"] } }))}
                        options={[{ value: "gut", label: "Por experiencia" }, { value: "data-informed", label: "Miro los datos y decido" }, { value: "data-driven", label: "Sobre todo, con datos" }]} />
                    </SectionGrid>
                    <ToggleCard label="Tienes un panel con los números al día" description="Se ve cómo va el negocio sin buscar en hojas de cálculo."
                      checked={draft.data.dashboardExists} onChange={() => setDraft(p => ({ ...p, data: { ...p.data, dashboardExists: !p.data.dashboardExists } }))} />
                  </div>
                )}

                {/* ── STEP 7: Finanzas ─────────────────────────────────── */}
                {step === 7 && (
                  <div className="space-y-5">
                    <SectionGrid>
                      <SelectField id="marginVis" label="Margen de cada producto o servicio"
                        hint="Si sabes qué deja dinero y qué no."
                        value={draft.finance.marginVisibility}
                        onChange={v => setDraft(p => ({ ...p, finance: { ...p.finance, marginVisibility: v as AuditAnswers["finance"]["marginVisibility"] } }))}
                        options={[{ value: "unknown", label: "No lo sé" }, { value: "rough", label: "Tengo una idea general" }, { value: "by-line", label: "Calculado uno a uno" }]} />
                      <SelectField id="cashflow" label="Control de caja"
                        hint="Si sabes cuánto dinero habrá en la cuenta el mes que viene."
                        value={draft.finance.cashflowControl}
                        onChange={v => setDraft(p => ({ ...p, finance: { ...p.finance, cashflowControl: v as AuditAnswers["finance"]["cashflowControl"] } }))}
                        options={[{ value: "none", label: "No lo llevo" }, { value: "monthly", label: "Lo miro cada mes" }, { value: "weekly", label: "Cada semana, con previsión" }]} />
                      <SelectField id="pricingReview" label="Revisión de precios"
                        hint="Cada cuánto los comparas con lo que te cuesta el trabajo."
                        value={draft.finance.pricingReview}
                        onChange={v => setDraft(p => ({ ...p, finance: { ...p.finance, pricingReview: v as AuditAnswers["finance"]["pricingReview"] } }))}
                        options={[{ value: "no-review", label: "No los reviso" }, { value: "annual", label: "Cada año" }, { value: "quarterly", label: "Cada trimestre" }]} />
                      <SelectField id="costStruct" label="Detalle de los costes"
                        hint="Si separas los fijos de los que dependen de cada trabajo."
                        value={draft.finance.costStructureVisibility}
                        onChange={v => setDraft(p => ({ ...p, finance: { ...p.finance, costStructureVisibility: v as AuditAnswers["finance"]["costStructureVisibility"] } }))}
                        options={[{ value: "unknown", label: "Sin separar" }, { value: "basic", label: "Solo los principales" }, { value: "detailed", label: "Por producto o proyecto" }]} />
                      <SelectField id="paymentTerms" label="Cuándo cobras"
                        hint="El plazo habitual desde la factura."
                        value={draft.finance.paymentTerms}
                        onChange={v => setDraft(p => ({ ...p, finance: { ...p.finance, paymentTerms: v as AuditAnswers["finance"]["paymentTerms"] } }))}
                        options={[{ value: "immediate", label: "Al momento o antes" }, { value: "30d", label: "A 30 días" }, { value: "60d+", label: "A 60 días o más" }]} />
                      <SelectField id="finForecast" label="Previsión de ingresos y gastos"
                        hint="Hasta dónde miras hacia delante."
                        value={draft.finance.financialForecasting}
                        onChange={v => setDraft(p => ({ ...p, finance: { ...p.finance, financialForecasting: v as AuditAnswers["finance"]["financialForecasting"] } }))}
                        options={[{ value: "none", label: "No la hago" }, { value: "basic", label: "A 3 meses" }, { value: "12m+", label: "A un año o más" }]} />
                    </SectionGrid>
                    <ToggleCard label="Sabes cuánto ganas con cada cliente" description="Lo que queda después de pagar lo que cuesta atenderlo."
                      checked={draft.finance.profitPerClientKnown} onChange={() => setDraft(p => ({ ...p, finance: { ...p.finance, profitPerClientKnown: !p.finance.profitPerClientKnown } }))} />
                  </div>
                )}

                {/* ── STEP 8: Seguridad ────────────────────────────────── */}
                {step === 8 && (
                  <div className="space-y-5">
                    <div className="border-l-2 border-brand bg-surface px-4 py-3 text-[13px] leading-relaxed text-soft">
                      Haz copias de seguridad y comprueba que se pueden recuperar. Tratar datos personales obliga a protegerlos. Estos controles son el mínimo.
                    </div>
                    <SectionGrid>
                      <ToggleCard label="Copias de seguridad automáticas" description="Se hacen solas y has comprobado que se pueden recuperar."
                        checked={draft.risk.backups} onChange={() => setDraft(p => ({ ...p, risk: { ...p.risk, backups: !p.risk.backups } }))} />
                      <ToggleCard label="Accesos con permisos y doble verificación" description="Cada persona entra solo donde le toca y confirma su acceso con un segundo paso."
                        checked={draft.risk.accessControl} onChange={() => setDraft(p => ({ ...p, risk: { ...p.risk, accessControl: !p.risk.accessControl } }))} />
                      <ToggleCard label="Lo básico de protección de datos" description="Política de privacidad, aviso de cookies y permiso en los formularios."
                        checked={draft.risk.rgpdBasics} onChange={() => setDraft(p => ({ ...p, risk: { ...p.risk, rgpdBasics: !p.risk.rgpdBasics } }))} />
                      <ToggleCard label="Programas actualizados" description="Los equipos y los programas reciben las actualizaciones de seguridad."
                        checked={draft.risk.securityUpdates} onChange={() => setDraft(p => ({ ...p, risk: { ...p.risk, securityUpdates: !p.risk.securityUpdates } }))} />
                      <ToggleCard label="Un plan para un fallo grave" description="Se sabe qué hacer y a quién avisar si se pierden o se filtran datos."
                        checked={draft.risk.incidentResponse} onChange={() => setDraft(p => ({ ...p, risk: { ...p.risk, incidentResponse: !p.risk.incidentResponse } }))} />
                      <ToggleCard label="Datos delicados cifrados" description="Contraseñas, datos de clientes y documentos importantes."
                        checked={draft.risk.dataEncryption} onChange={() => setDraft(p => ({ ...p, risk: { ...p.risk, dataEncryption: !p.risk.dataEncryption } }))} />
                    </SectionGrid>
                  </div>
                )}

                {/* ── STEP 9: Informe ──────────────────────────────────── */}
                {step === CONTACT_STEP && (
                  <div className="space-y-6">
                    <ToggleCard
                      label={pdfByEmail ? "Quiero recibir el informe por correo, en PDF" : "Quiero que me contactéis para comentarlo"}
                      description={pdfByEmail
                        ? "También puedes descargarlo en la pantalla siguiente."
                        : "La primera conversación son 30 minutos, sin coste. Te respondemos en 24 horas laborables."}
                      checked={wantsEmail} onChange={() => setContact("wantsEmail", !wantsEmail)} />
                    {wantsEmail && (
                      <div className="space-y-4">
                        <div className="grid gap-3.5 sm:grid-cols-2">
                          <TextInput id="contactName" label="Nombre (opcional)" value={draft.contact.contactName ?? ""} onChange={v => setContact("contactName", v)} error={contactErrors.contactName} placeholder="Ana García" autoComplete="name" />
                          <TextInput id="email" label="Correo" value={draft.contact.email ?? ""} onChange={v => setContact("email", v)} error={contactErrors.email} placeholder="ana@empresa.com" autoComplete="email" inputMode="email" required />
                          <TextInput id="company" label="Empresa (opcional)" value={draft.contact.companyName ?? ""} onChange={v => setContact("companyName", v)} error={contactErrors.companyName} placeholder="Mi Empresa SL" autoComplete="organization" />
                          <TextInput id="website" label="Web (opcional)" value={draft.contact.website ?? ""} onChange={v => setContact("website", v)} error={contactErrors.website} placeholder="miempresa.es" autoComplete="url" inputMode="url" />
                          <TextInput id="phone" label="Teléfono (opcional)" value={draft.contact.phone ?? ""} onChange={v => setContact("phone", v)} error={contactErrors.phone} placeholder="+34 600 000 000" autoComplete="tel" inputMode="tel" />
                        </div>
                        <label className="flex items-start gap-3 cursor-pointer">
                          <input type="checkbox" checked={draft.contact.consent} onChange={e => setContact("consent", e.target.checked)} required className="mt-1 h-4 w-4 flex-none"
                            aria-invalid={contactErrors.consent ? true : undefined} aria-describedby={contactErrors.consent ? "consent-error" : undefined} />
                          <span className="text-[13px] leading-relaxed text-soft">
                            He leído y acepto la <a href="/legal/privacidad" target="_blank" rel="noopener" className="font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-brand">política de privacidad</a>.{" "}
                            {pdfByEmail ? "Qubelia usará estos datos para enviarme el informe y escribirme sobre él." : "Qubelia usará estos datos para responderme."}
                          </span>
                        </label>
                        {contactErrors.consent && <p id="consent-error" className={`${FIELD_ERROR} -mt-2 pl-7`}>{contactErrors.consent}</p>}
                        <p className="text-[13px] leading-relaxed text-soft">
                          Responsable: Daniil Kuradchik Pekarskaya (Qubelia). Finalidad: responderte. Derechos: acceso, rectificación, supresión y los demás que explica la política de privacidad, en hola@qubelia.es.
                        </p>
                      </div>
                    )}
                    <p className="border border-line bg-surface p-4 text-[13px] leading-relaxed text-soft">
                      Al ver el resultado guardamos tus respuestas, la puntuación y qué navegador usas. Si no dejas tus datos, van sin tu nombre ni tu correo.
                    </p>
                  </div>
                )}

                {/* ── STEP 10: Resultado ───────────────────────────────── */}
                {step === RESULT_STEP && result && (
                  <div className="space-y-6">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                      {/* aria-disabled y no disabled: un botón apagado pierde el foco del teclado. */}
                      <Button variant="primary" onClick={handlePdfDownload} aria-disabled={pdfStatus === "loading"} className="w-full flex-none sm:w-auto">
                        {pdfStatus === "loading" ? "Preparando el PDF…" : "Descargar en PDF"}
                      </Button>
                      <div role="status" className="text-sm leading-relaxed text-soft">
                        {submitMessage && <p>{submitMessage}</p>}
                        {pdfStatus === "done" && <p>PDF descargado.</p>}
                        {pdfStatus === "error" && <p>No se ha podido crear el PDF. Inténtalo de nuevo.</p>}
                      </div>
                    </div>

                    {/* Hero score */}
                    <motion.div
                      className="border border-line bg-page p-6"
                      initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-6">
                        <div>
                          <h3 className="section-tag mb-3">Puntuación global</h3>
                          <p className="flex items-baseline gap-2">
                            <span className="text-6xl font-semibold tabular-nums tracking-tight text-ink">
                              <Counter to={result.scores.total} />
                            </span>
                            <span className="text-2xl font-semibold text-faint">/100</span>
                          </p>
                          <p className="mt-3 text-sm text-soft">Nivel: <span className="font-semibold text-ink">{LEVEL_LABELS[scoreBucket(result.scores.total)]}</span></p>
                        </div>
                        <div className="w-full sm:w-52">
                          <RadarChart result={result} />
                        </div>
                      </div>
                      <div className="mt-6 h-1.5 w-full overflow-hidden bg-line">
                        <motion.div
                          className="h-full bg-brand-600"
                          initial={{ width: 0 }} animate={{ width: `${result.scores.total}%` }} transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
                        />
                      </div>
                    </motion.div>

                    {/* Summary */}
                    <div className="border border-line bg-page p-6">
                      <h3 className="section-tag mb-4">Resumen</h3>
                      <ul className="divide-y divide-line border-t border-line">
                        {result.report.summary.map((item, i) => (
                          <motion.li key={i} className="py-3 text-sm leading-relaxed text-soft" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: i * 0.06 }}>
                            {item}
                          </motion.li>
                        ))}
                      </ul>
                    </div>

                    {/* Score breakdown */}
                    <div className="border border-line bg-page p-6">
                      <h3 className="section-tag mb-3">Puntuación por área</h3>
                      <p className="mb-5 text-[13px] leading-relaxed text-soft">La línea marca la referencia orientativa. La pone Qubelia para cada sector.</p>
                      <ul className="space-y-5">
                        {AUDIT_AREAS.map(area => (
                          <ScoreBar key={area} label={AREA_LABELS[area]} value={result.scores[area]} reference={result.report.benchmarks[area]} />
                        ))}
                      </ul>
                    </div>

                    {/* Strengths */}
                    <div className="border border-line bg-page p-6">
                      <h3 className="section-tag mb-4">Puntos fuertes</h3>
                      <ul className="divide-y divide-line border-t border-line">
                        {result.report.strengths.map((item, i) => (
                          <li key={i} className="py-3 text-sm leading-relaxed text-soft">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Weak points */}
                    {result.report.weakPoints.length > 0 && (
                      <div className="border border-line bg-page p-6">
                        <h3 className="section-tag mb-4">Puntos flojos</h3>
                        <ul className="divide-y divide-line border-t border-line">
                          {result.report.weakPoints.map((item, i) => (
                            <motion.li key={i} className="flex items-start gap-4 py-3.5" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: i * 0.05 }}>
                              <span className="mt-0.5 flex-none text-sm font-medium tabular-nums text-faint">{String(i + 1).padStart(2, "0")}</span>
                              <div className="flex min-w-0 flex-1 flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-4">
                                <p className="text-sm leading-snug text-soft">{item.text}</p>
                                <SeverityBadge severity={item.severity} />
                              </div>
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Opportunities */}
                    {result.report.opportunities.length > 0 && (
                      <div>
                        <h3 className="section-tag mb-4">Oportunidades de mejora</h3>
                        <ul className="grid gap-4 xl:grid-cols-3">
                          {result.report.opportunities.map((opp, i) => (
                            <OpportunityCard key={i} opp={opp} index={i} />
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Quick wins */}
                    <div className="border border-line bg-page p-6">
                      <h3 className="section-tag mb-4">Primeros pasos</h3>
                      <ul className="divide-y divide-line border-t border-line">
                        {result.report.quickWins.map((item, i) => (
                          <li key={i} className="flex items-start gap-4 py-3.5">
                            <span className="mt-0.5 flex-none text-sm font-medium tabular-nums text-faint">{String(i + 1).padStart(2, "0")}</span>
                            <div className="min-w-0 flex-1">
                              <p className="text-sm leading-snug text-soft">{item.text}</p>
                              <p className="mt-1 text-xs text-mute">{item.timeframe} · {item.effort === "low" ? "poco esfuerzo" : "esfuerzo medio"}</p>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Roadmap */}
                    <div className="border border-line bg-page p-6">
                      <h3 className="section-tag mb-5">Plan de 90 días</h3>
                      <div className="divide-y divide-line border-t border-line">
                        {result.report.roadmap.map((phase, pi) => (
                          <div key={pi} className="flex gap-5 py-5">
                            <span className="flex-none text-2xl font-light leading-none tabular-nums text-faint">
                              {String(pi + 1).padStart(2, "0")}
                            </span>
                            <div className="min-w-0">
                              <h4 className="text-sm font-semibold tracking-tight text-ink">{phase.title}</h4>
                              <p className="mt-1 mb-3 text-[13px] text-mute">{phase.goal}</p>
                              <ul className="space-y-1.5">
                                {phase.tasks.map((task, ti) => (
                                  <li key={ti} className="flex gap-2 text-[13px] leading-snug text-soft">
                                    <span aria-hidden className="text-brand">·</span>
                                    <span>{task}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Impact matrix */}
                    <div className="border border-line bg-page p-6">
                      <h3 className="section-tag mb-5">Impacto y esfuerzo</h3>
                      <div className="grid gap-px bg-line sm:grid-cols-2">
                        {result.report.impactMatrix.map(group => (
                          <div key={group.label} className="bg-page p-4">
                            <h4 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">{group.label}</h4>
                            <ul className="space-y-1.5">
                              {group.items.map(item => (
                                <li key={item} className="flex gap-2 text-[13px] leading-snug text-soft">
                                  <span aria-hidden className="text-faint">·</span>
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* CTA */}
                    <motion.div
                      className="band-dark p-6 sm:p-8"
                      initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
                    >
                      <h3 className="text-h3">Comentamos tu resultado</h3>
                      <p className="mt-3 mb-6 text-sm leading-relaxed text-soft">Cuéntanos qué proceso te frena. La primera conversación son 30 minutos, sin coste. Te respondemos en 24 horas laborables.</p>
                      <a href="/#contacto" className="xp-btn xp-btn--invert">Pedir diagnóstico</a>
                    </motion.div>
                  </div>
                )}

              </motion.div>
            </AnimatePresence>

            {/* Error */}
            {errorMessage && (
              <div role="alert" className="border-l-2 border-brand bg-surface px-4 py-3 text-sm text-ink">{errorMessage}</div>
            )}

            {/* Navigation */}
            <div className="flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
              <Button variant="ghost" onClick={() => goTo(step - 1)} disabled={step === 0} className="w-full sm:w-auto">Anterior</Button>
              {step < RESULT_STEP ? (
                <Button variant="primary" onClick={goNext} className="w-full sm:w-auto">{step === CONTACT_STEP ? "Ver resultado" : "Siguiente"}</Button>
              ) : (
                <Button variant="ghost" onClick={restart} className="w-full sm:w-auto">Repetir análisis</Button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ── RIGHT: Summary + CTA ─────────────────────────────────────── */}
      <aside aria-label="Tu análisis" className="order-3 lg:order-none space-y-6 lg:sticky lg:top-24">
        <div className="border border-line bg-page p-5">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">Tu análisis</p>
          <dl className="divide-y divide-line border-t border-line">
            {[
              { label: "Sector", value: verticalLabel },
              { label: "Objetivo", value: goalLabel },
              { label: "Puntuación", value: step === RESULT_STEP && result ? `${result.scores.total}/100` : "Al terminar" },
            ].map(row => (
              <div key={row.label} className="flex items-baseline justify-between gap-3 py-2.5 text-xs">
                <dt className="text-mute">{row.label}</dt>
                <dd className="text-right font-medium text-ink">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {step < RESULT_STEP && (
          <div className="border border-line bg-page p-5">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">Si prefieres hablar</p>
            <p className="mb-5 text-[13px] leading-relaxed text-soft">Una primera conversación de 30 minutos, sin coste. Te respondemos en 24 horas laborables.</p>
            <Button as="a" href="/#contacto" variant="primary" size="sm" className="w-full">Pedir diagnóstico</Button>
          </div>
        )}
      </aside>

    </div>
    </MotionRoot>
  );
}
