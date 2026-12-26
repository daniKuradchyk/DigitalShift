"use client";

import { useState, useMemo, useEffect, useId } from "react";
import { PRICES, euros, thousands, weeksRange } from "@/content/prices";
import { trackEvent } from "@/lib/analytics";
import {
  HOURLY_RATE,
  PROJECT_TYPES,
  MODULES,
  COMPLEXITY_MULTIPLIERS,
  USERS_SCALE_MULTIPLIERS,
  DESIGN_LEVELS,
  QA_LEVELS,
  INFRA_LEVELS,
  SECURITY_OPTIONS,
  SCENARIOS,
  DEFAULT_QUICK,
  type ModuleLevel,
  type ScenarioKey,
} from "./config";
import { calcQuick, calcAdvanced, type CalcResult, type AdvancedInput } from "./engine";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function fmtH(n: number) {
  return `${thousands(n)} h`;
}

/** En un proyecto muy grande, una fase corta se redondea a cero. */
function fmtPct(n: number) {
  return n === 0 ? "menos del 1 %" : `${n} %`;
}

/** «4–6 semanas», o «4 semanas» si el mínimo y el máximo coinciden. */
function fmtWeeks({ minWeeks, maxWeeks }: CalcResult["timeline"]) {
  return `${minWeeks === maxWeeks ? minWeeks : `${minWeeks}–${maxWeeks}`} semanas`;
}

const MODULE_SECTIONS = Array.from(new Set(MODULES.map((m) => m.section)));

const LEVEL_LABELS: Record<ModuleLevel, string> = {
  none:     "No",
  basic:    "Básico",
  medium:   "Medio",
  advanced: "Avanzado",
};

const MAX_INTEGRATIONS = 15;

// ─── Form state and share link ────────────────────────────────────────────────

type Mode = "quick" | "advanced";

const DEFAULT_FORM: AdvancedInput = { ...DEFAULT_QUICK, modules: {}, securityOptions: [] };

interface ModeProps {
  form: AdvancedInput;
  set: <K extends keyof AdvancedInput>(key: K, value: AdvancedInput[K]) => void;
}

const OPTION_TABLES = {
  projectType: PROJECT_TYPES,
  complexity:  COMPLEXITY_MULTIPLIERS,
  usersScale:  USERS_SCALE_MULTIPLIERS,
  designLevel: DESIGN_LEVELS,
  qaLevel:     QA_LEVELS,
  infraLevel:  INFRA_LEVELS,
};

function encodeState(mode: Mode, form: AdvancedInput): string {
  return btoa(JSON.stringify({ m: mode, f: form }));
}

/** Un enlace puede llegar cortado o manipulado: si algo no encaja, se ignora entero y se abre con los valores de partida. */
function decodeState(s: string): { mode: Mode; form: AdvancedInput } | null {
  try {
    const { m, f } = JSON.parse(atob(s));
    const ok =
      (m === "quick" || m === "advanced") &&
      Object.entries(OPTION_TABLES).every(([key, table]) => Object.hasOwn(table, f[key])) &&
      Number.isInteger(f.integrations) && f.integrations >= 0 && f.integrations <= MAX_INTEGRATIONS &&
      typeof f.hasDocumentation === "boolean" &&
      Object.entries(f.modules).every(([id, level]) => MODULES.some((mod) => mod.id === id) && Object.hasOwn(LEVEL_LABELS, String(level))) &&
      new Set(f.securityOptions).size === f.securityOptions.length &&
      f.securityOptions.every((id: string) => SECURITY_OPTIONS.some((o) => o.id === id));
    return ok ? { mode: m, form: f } : null;
  } catch {
    return null;
  }
}

// ─── Sub-components ───────────────────────────────────────────────────────────

const FIELD_LABEL = "block text-sm font-medium text-ink mb-1.5";
const FIELD_HINT  = "text-[13px] text-mute mb-2";

function SelectField({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string; description?: string }[];
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className={FIELD_LABEL}>
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border border-line-strong bg-page px-3 py-2.5 text-sm text-ink"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      {options.find((o) => o.value === value)?.description && (
        <p className="mt-2 text-[13px] text-mute">
          {options.find((o) => o.value === value)?.description}
        </p>
      )}
    </div>
  );
}

function NumberStepper({
  label,
  value,
  onChange,
  min = 0,
  max = 20,
  hint,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  hint?: string;
}) {
  const id = useId();
  return (
    <div role="group" aria-labelledby={id}>
      <p id={id} className={FIELD_LABEL}>
        {label}
      </p>
      {hint && <p className={FIELD_HINT}>{hint}</p>}
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Restar una integración"
          onClick={() => onChange(Math.max(min, value - 1))}
          className="flex h-9 w-9 items-center justify-center border border-line-strong bg-page text-lg text-ink transition-colors hover:border-ink"
        >
          −
        </button>
        <output className="min-w-[2rem] text-center text-lg font-semibold tabular-nums text-ink">{value}</output>
        <button
          type="button"
          aria-label="Sumar una integración"
          onClick={() => onChange(Math.min(max, value + 1))}
          className="flex h-9 w-9 items-center justify-center border border-line-strong bg-page text-lg text-ink transition-colors hover:border-ink"
        >
          +
        </button>
      </div>
    </div>
  );
}

function LevelPicker({
  label,
  value,
  onChange,
}: {
  label: string;
  value: ModuleLevel;
  onChange: (v: ModuleLevel) => void;
}) {
  const levels: ModuleLevel[] = ["none", "basic", "medium", "advanced"];
  return (
    <div role="group" aria-label={label} className="grid grid-cols-4 gap-px bg-line">
      {levels.map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => onChange(l)}
          aria-pressed={value === l}
          className={`px-1.5 py-1.5 text-[11px] font-medium transition-colors ${
            value === l
              ? "bg-ink text-page"
              : "bg-page text-mute hover:bg-surface"
          }`}
        >
          {LEVEL_LABELS[l]}
        </button>
      ))}
    </div>
  );
}

function Bars({ title, rows }: { title: string; rows: { label: string; value: string; width: number }[] }) {
  return (
    <div className="border border-line bg-page p-4 sm:p-5">
      <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">{title}</p>
      <dl className="space-y-4">
        {rows.map(({ label, value, width }) => (
          <div key={label}>
            <div className="flex items-baseline justify-between gap-3 text-xs">
              <dt className="text-soft">{label}</dt>
              <dd className="flex-shrink-0 font-medium tabular-nums text-ink">{value}</dd>
            </div>
            <div className="mt-1.5 h-1.5 overflow-hidden bg-line">
              <div className="h-full bg-brand-600 transition-all duration-500" style={{ width: `${width}%` }} />
            </div>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Breakdown({ result }: { result: CalcResult }) {
  const maxH = Math.max(...result.drivers.map((d) => d.hours), 1);
  return (
    <div className="grid items-start gap-6 sm:grid-cols-2">
      <Bars
        title="En qué se van las horas"
        rows={result.phases.map(({ label, pct, hours }) => ({ label, value: `${fmtH(hours)} · ${fmtPct(pct)}`, width: pct }))}
      />
      <Bars
        title="Lo que más pesa"
        rows={result.drivers.map(({ label, hours }) => ({ label, value: fmtH(hours), width: Math.round((hours / maxH) * 100) }))}
      />
    </div>
  );
}

type CopyState = "idle" | "done" | "error";

function ResultPanel({ result, copied, onCopy }: { result: CalcResult; copied: CopyState; onCopy: () => void }) {
  return (
    <div className="space-y-6">
      {/* Scenarios */}
      <div>
        {/* flex-wrap: con importes de seis cifras las tres tarjetas no caben y se salían de la columna */}
        <dl className="flex flex-wrap gap-3">
          {(Object.keys(SCENARIOS) as ScenarioKey[]).map((k) => (
            <div key={k} className={`flex-1 border px-3 py-4 ${k === "mid" ? "border-ink bg-surface" : "border-line bg-page"}`}>
              <dt className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">{SCENARIOS[k].label}</dt>
              <dd className="text-xl font-semibold tracking-tight tabular-nums text-ink">{euros(result.scenarios[k].price)}</dd>
              <dd className="mt-1 text-xs tabular-nums text-mute">{fmtH(result.scenarios[k].hours)}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-xs leading-relaxed text-mute">
          El optimista quita un {100 - SCENARIOS.low.mult * 100}&nbsp;% de horas. El conservador añade un{" "}
          {SCENARIOS.high.mult * 100 - 100}&nbsp;%.
        </p>
      </div>

      {/* Timeline + team */}
      <div className="border border-line bg-page">
        <dl className="grid grid-cols-2 divide-x divide-line">
          <div className="p-4">
            <dt className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">Trabajo estimado</dt>
            <dd className="text-lg font-semibold tabular-nums tracking-tight text-ink">{fmtWeeks(result.timeline)}</dd>
          </div>
          <div className="p-4">
            <dt className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">Horas totales</dt>
            <dd className="text-lg font-semibold tabular-nums tracking-tight text-ink">{fmtH(result.scenarios.mid.hours)}</dd>
          </div>
        </dl>
        <p className="border-t border-line p-4 text-[13px] leading-relaxed text-soft">
          Cuenta dos personas a jornada completa y un mínimo de {PRICES[result.service].weeks[0]} semanas. El
          calendario es más largo: faltan el estudio del proceso, tus revisiones y las esperas.{" "}
          {result.timeline.maxWeeks > 26
            ? `Con más de seis meses de trabajo, el proyecto se hace por entregas y la primera llega en ${weeksRange(result.service)}.`
            : `La primera entrega llega en ${weeksRange(result.service)}${result.service === "software-a-medida" ? " y un proyecto completo dura de tres a seis meses" : ""}.`}
        </p>
      </div>

      {/* Team */}
      <div className="border border-line bg-page p-4">
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">Especialidades que hacen falta</p>
        <ul className="flex flex-wrap gap-2">
          {result.team.map((t) => (
            <li key={t} className="border border-line px-2.5 py-1 text-xs text-soft">
              {t}
            </li>
          ))}
        </ul>
        <p className="mt-4 border-t border-line pt-4 text-[13px] leading-relaxed text-soft">{result.approach}</p>
      </div>

      {/* CTA */}
      <div className="band-dark p-5 sm:p-6">
        <p className="mb-2 text-base font-semibold leading-snug tracking-tight text-white">
          El precio de verdad se cierra antes de empezar.
        </p>
        <p className="mb-5 text-[13px] leading-relaxed text-soft">
          La primera conversación dura 30 minutos y no cuesta nada. Después cerramos alcance, plazo y precio.
        </p>
        <div className="flex flex-wrap gap-3">
          {/* Dentro del panel azul bg-page y text-ink se re-mapean (azul sobre azul): botón blanco fijo. */}
          <a
            href="/#contacto"
            onClick={() => trackEvent("calculadora_coste_cta", { from: "result_panel" })}
            className="inline-flex items-center rounded-[2px] bg-white px-4 py-2.5 text-sm font-medium tracking-tight text-brand-700 transition-colors hover:bg-white/90"
          >
            Pedir diagnóstico
          </a>
          <button
            type="button"
            onClick={onCopy}
            className="inline-flex items-center gap-2 rounded-[2px] border border-white/30 px-4 py-2.5 text-sm font-medium tracking-tight text-white transition-colors hover:border-white"
          >
            {copied === "error" ? (
              "No se ha podido copiar"
            ) : copied === "done" ? (
              <>
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M2 8l4 4 8-8" />
                </svg>
                Copiado
              </>
            ) : (
              <>
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <rect x="5" y="5" width="9" height="9" rx="1.5" />
                  <path d="M11 5V3.5A1.5 1.5 0 0 0 9.5 2h-6A1.5 1.5 0 0 0 2 3.5v6A1.5 1.5 0 0 0 3.5 11H5" />
                </svg>
                Copiar resumen y enlace
              </>
            )}
          </button>
        </div>
      </div>

      <p className="text-xs leading-relaxed text-mute">
        Estimación orientativa, con horas de partida fijadas por nosotros y a {HOURLY_RATE}&nbsp;€ la hora. El precio final
        depende de lo que haya que construir.
      </p>
    </div>
  );
}

// ─── Quick mode ────────────────────────────────────────────────────────────────

function QuickMode({ form, set }: ModeProps) {
  return (
    <div className="space-y-6">
      <SelectField
        label="Tipo de proyecto"
        value={form.projectType}
        onChange={(v) => set("projectType", v)}
        options={Object.entries(PROJECT_TYPES).map(([k, v]) => ({ value: k, label: v.label, description: v.description }))}
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <SelectField
          label="Complejidad de negocio"
          value={form.complexity}
          onChange={(v) => set("complexity", v)}
          options={Object.entries(COMPLEXITY_MULTIPLIERS).map(([k, v]) => ({ value: k, label: v.label, description: v.description }))}
        />
        <SelectField
          label="Volumen de usuarios"
          value={form.usersScale}
          onChange={(v) => set("usersScale", v)}
          options={Object.entries(USERS_SCALE_MULTIPLIERS).map(([k, v]) => ({ value: k, label: v.label }))}
        />
        <SelectField
          label="Nivel de diseño"
          value={form.designLevel}
          onChange={(v) => set("designLevel", v)}
          options={Object.entries(DESIGN_LEVELS).map(([k, v]) => ({ value: k, label: v.label, description: v.description }))}
        />
        <SelectField
          label="Pruebas"
          value={form.qaLevel}
          onChange={(v) => set("qaLevel", v)}
          options={Object.entries(QA_LEVELS).map(([k, v]) => ({ value: k, label: v.label, description: v.description }))}
        />
        <SelectField
          label="Infraestructura"
          value={form.infraLevel}
          onChange={(v) => set("infraLevel", v)}
          options={Object.entries(INFRA_LEVELS).map(([k, v]) => ({ value: k, label: v.label, description: v.description }))}
        />
        <NumberStepper
          label="Integraciones externas"
          value={form.integrations}
          onChange={(v) => set("integrations", v)}
          min={0}
          max={MAX_INTEGRATIONS}
          hint="APIs, CRM, ERP, pasarelas de pago…"
        />
      </div>

      {form.integrations > 0 && (
        <label className="flex cursor-pointer select-none items-center gap-3">
          <input
            type="checkbox"
            checked={form.hasDocumentation}
            onChange={(e) => set("hasDocumentation", e.target.checked)}
            className="h-4 w-4"
          />
          <span className="text-sm text-soft">Las APIs están bien documentadas</span>
        </label>
      )}
    </div>
  );
}

// ─── Advanced mode ─────────────────────────────────────────────────────────────

function AdvancedMode({ form, set }: ModeProps) {
  const [openSection, setOpenSection] = useState<string | null>(MODULE_SECTIONS[0]);

  function toggleSecurity(id: string) {
    set(
      "securityOptions",
      form.securityOptions.includes(id)
        ? form.securityOptions.filter((x) => x !== id)
        : [...form.securityOptions, id],
    );
  }

  const selectedModuleCount = Object.values(form.modules).filter((l) => l !== "none").length;

  return (
    <div className="space-y-4">
      {/* Project type */}
      <SelectField
        label="Tipo de proyecto"
        value={form.projectType}
        onChange={(v) => set("projectType", v)}
        options={Object.entries(PROJECT_TYPES).map(([k, v]) => ({ value: k, label: v.label, description: v.description }))}
      />

      {/* Module sections */}
      {MODULE_SECTIONS.map((section) => {
        const sectionModules = MODULES.filter((m) => m.section === section);
        const activeMods = sectionModules.filter((m) => (form.modules[m.id] ?? "none") !== "none").length;
        const isOpen = openSection === section;
        return (
          <div key={section} className="border border-line bg-page">
            <button
              type="button"
              onClick={() => setOpenSection(isOpen ? null : section)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between px-5 py-4 text-left transition-colors hover:bg-surface"
            >
              <span className="text-sm font-semibold tracking-tight text-ink">{section}</span>
              <div className="flex items-center gap-3">
                {activeMods > 0 && (
                  <span className="inline-flex h-5 min-w-[1.25rem] items-center justify-center border border-line px-1.5 text-[10px] font-medium tabular-nums text-ink">
                    {activeMods}
                  </span>
                )}
                <svg
                  viewBox="0 0 16 16"
                  className={`h-4 w-4 text-mute transition-transform ${isOpen ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden
                >
                  <path d="M4 6l4 4 4-4" />
                </svg>
              </div>
            </button>
            {isOpen && (
              <div className="space-y-5 border-t border-line px-5 py-5">
                {sectionModules.map((mod) => (
                  <div key={mod.id}>
                    <div className="mb-2 flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-medium text-ink">{mod.label}</p>
                        {mod.description && (
                          <p className="mt-0.5 text-[13px] text-mute">{mod.description}</p>
                        )}
                      </div>
                      {(form.modules[mod.id] ?? "none") !== "none" && (
                        <span className="flex-shrink-0 text-xs tabular-nums text-mute">
                          {mod.hours[form.modules[mod.id] ?? "none"]} h
                        </span>
                      )}
                    </div>
                    <LevelPicker
                      label={mod.label}
                      value={form.modules[mod.id] ?? "none"}
                      onChange={(l) => set("modules", { ...form.modules, [mod.id]: l })}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}

      {/* Config options */}
      <div className="space-y-6 border border-line bg-page p-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">Configuración técnica</p>
        <div className="grid gap-5 sm:grid-cols-2">
          <SelectField
            label="Complejidad de negocio"
            value={form.complexity}
            onChange={(v) => set("complexity", v)}
            options={Object.entries(COMPLEXITY_MULTIPLIERS).map(([k, v]) => ({ value: k, label: v.label, description: v.description }))}
          />
          <SelectField
            label="Volumen de usuarios"
            value={form.usersScale}
            onChange={(v) => set("usersScale", v)}
            options={Object.entries(USERS_SCALE_MULTIPLIERS).map(([k, v]) => ({ value: k, label: v.label }))}
          />
          <SelectField
            label="Nivel de diseño"
            value={form.designLevel}
            onChange={(v) => set("designLevel", v)}
            options={Object.entries(DESIGN_LEVELS).map(([k, v]) => ({ value: k, label: v.label, description: v.description }))}
          />
          <SelectField
            label="Pruebas"
            value={form.qaLevel}
            onChange={(v) => set("qaLevel", v)}
            options={Object.entries(QA_LEVELS).map(([k, v]) => ({ value: k, label: v.label, description: v.description }))}
          />
          <SelectField
            label="Infraestructura"
            value={form.infraLevel}
            onChange={(v) => set("infraLevel", v)}
            options={Object.entries(INFRA_LEVELS).map(([k, v]) => ({ value: k, label: v.label, description: v.description }))}
          />
          <NumberStepper
            label="Integraciones externas"
            value={form.integrations}
            onChange={(v) => set("integrations", v)}
            min={0}
            max={MAX_INTEGRATIONS}
            hint="APIs, CRM, ERP, pasarelas…"
          />
        </div>
        {form.integrations > 0 && (
          <label className="flex cursor-pointer select-none items-center gap-3">
            <input
              type="checkbox"
              checked={form.hasDocumentation}
              onChange={(e) => set("hasDocumentation", e.target.checked)}
              className="h-4 w-4"
            />
            <span className="text-sm text-soft">Las APIs están bien documentadas</span>
          </label>
        )}
      </div>

      {/* Security options */}
      <div className="border border-line bg-page p-5">
        <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">Seguridad</p>
        <div className="grid gap-2 sm:grid-cols-2">
          {SECURITY_OPTIONS.map((opt) => {
            const active = form.securityOptions.includes(opt.id);
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => toggleSecurity(opt.id)}
                aria-pressed={active}
                className={`flex items-center justify-between gap-2 border px-3 py-2.5 text-left text-xs transition-colors ${
                  active
                    ? "border-ink bg-surface text-ink"
                    : "border-line text-soft hover:border-line-strong"
                }`}
              >
                <span className="font-medium">{opt.label}</span>
                <span className="flex-shrink-0 tabular-nums text-mute">{opt.hours} h</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Summary badge */}
      <div className="flex items-center gap-3 text-xs text-mute">
        <span className="inline-flex h-5 min-w-[1.25rem] items-center justify-center border border-line px-1.5 text-[10px] font-medium tabular-nums text-ink">
          {selectedModuleCount}
        </span>
        módulos seleccionados
      </div>
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function CostCalculator() {
  const [mode, setMode] = useState<Mode>("quick");
  const [form, setForm] = useState<AdvancedInput>(DEFAULT_FORM);
  const [copied, setCopied] = useState<CopyState>("idle");

  const result = useMemo(() => (mode === "quick" ? calcQuick(form) : calcAdvanced(form)), [mode, form]);

  const set: ModeProps["set"] = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const handleModeChange = (m: Mode) => {
    setMode(m);
    trackEvent("calculadora_coste_modo_cambio", { mode: m });
  };

  const handleCopy = () => {
    const { low, mid, high } = result.scenarios;
    const text = [
      "Estimación de coste de software a medida · Qubelia",
      `Proyecto: ${PROJECT_TYPES[form.projectType].label}`,
      `Estimación: ${euros(mid.price)} (${fmtH(mid.hours)} a ${HOURLY_RATE} € la hora)`,
      `Horquilla: de ${euros(low.price)} a ${euros(high.price)}`,
      `Trabajo: ${fmtWeeks(result.timeline)}, sin contar el estudio del proceso, las revisiones ni las esperas`,
      "",
      "En qué se van las horas:",
      ...result.phases.map((p) => `  · ${p.label}: ${fmtH(p.hours)} (${fmtPct(p.pct)})`),
      "",
      `La misma estimación, para cambiarla: ${window.location.origin}${window.location.pathname}?c=${encodeURIComponent(encodeState(mode, form))}`,
    ].join("\n");
    const show = (state: CopyState) => {
      setCopied(state);
      setTimeout(() => setCopied("idle"), 2500);
    };
    navigator.clipboard.writeText(text).then(
      () => {
        show("done");
        trackEvent("calculadora_coste_cta", { from: "copy_summary" });
      },
      () => show("error") // el navegador puede negar el permiso
    );
  };

  // Track page view once and open the shared estimate, if the link brings one
  useEffect(() => {
    trackEvent("calculadora_coste_vista");
    const shared = decodeState(new URLSearchParams(window.location.search).get("c") ?? "");
    if (shared) {
      setMode(shared.mode);
      setForm(shared.form);
    }
  }, []);

  // Una estimación por cada configuración en la que alguien se para, no una por cada clic
  useEffect(() => {
    if (form === DEFAULT_FORM) return;
    const timer = setTimeout(() => {
      trackEvent("calculadora_coste_calculo", { mode, projectType: form.projectType });
    }, 2000);
    return () => clearTimeout(timer);
  }, [mode, form]);

  return (
    <section aria-labelledby="cost-calc-title">
      <h2 id="cost-calc-title" className="sr-only">Calculadora de coste</h2>

      {/* Mode switcher */}
      <div className="mb-10 flex w-fit gap-px border border-line bg-line">
        {(["quick", "advanced"] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => handleModeChange(m)}
            aria-pressed={mode === m}
            className={`px-5 py-2.5 text-sm font-medium transition-colors ${
              mode === m
                ? "bg-ink text-page"
                : "bg-page text-soft hover:bg-surface"
            }`}
          >
            {m === "quick" ? "Estimación rápida" : "Configuración avanzada"}
          </button>
        ))}
      </div>

      <div className="grid items-start gap-10 lg:grid-cols-[1fr_380px]">
        {/* Left: form */}
        <div>
          {mode === "quick" ? (
            <QuickMode form={form} set={set} />
          ) : (
            <AdvancedMode form={form} set={set} />
          )}
        </div>

        {/* Right: results (sticky on desktop). The breakdown goes under the form. */}
        <div className="under-nav lg:sticky lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">Resultado</p>
          <ResultPanel result={result} copied={copied} onCopy={handleCopy} />
        </div>

        <Breakdown result={result} />
      </div>
    </section>
  );
}
