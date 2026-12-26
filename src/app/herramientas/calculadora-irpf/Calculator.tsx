"use client";

import React, { useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Button from "@/components/common/Button";
import { calculateTax, getRules, TAX_YEARS, type Bracket, type TaxInput, type TaxYear } from "@/lib/tax-engine";
import {
  calculateModulosAssisted,
  calculateModulosSimple,
  daysInYear,
  estimateModelo131Payments,
  estimateWithholding1Percent,
  getModulosDataset,
  type ModulosActivity,
} from "@/lib/tax-engine/modulos";
import { echoNumber, parseNumber } from "@/lib/numbers";

type Situation = "employee" | "autonomo" | "pluri";
type RetaMode = "annual" | "monthly";

type OtherPayer = {
  id: string;
  gross: string;
  withhold: string;
  ss: string;
};

const steps = [
  { id: "A", title: "Situación", summary: "Escenario y residencia" },
  { id: "B", title: "Ingresos", summary: "Rentas y retenciones" },
  { id: "C", title: "Personal", summary: "Familia y situación" },
  { id: "D", title: "Otros gastos", summary: "Suministros y comidas" },
  { id: "E", title: "Resultado", summary: "Estimación y desglose" },
] as const;

const ccaaOptions = [
  { value: "", label: "Sin seleccionar" },
  { value: "andalucia", label: "Andalucía" },
  { value: "aragon", label: "Aragón" },
  { value: "asturias", label: "Asturias" },
  { value: "baleares", label: "Baleares" },
  { value: "canarias", label: "Canarias" },
  { value: "cantabria", label: "Cantabria" },
  { value: "castilla-la-mancha", label: "Castilla-La Mancha" },
  { value: "castilla-y-leon", label: "Castilla y León" },
  { value: "cataluna", label: "Cataluña" },
  { value: "extremadura", label: "Extremadura" },
  { value: "galicia", label: "Galicia" },
  { value: "madrid", label: "Madrid" },
  { value: "murcia", label: "Murcia" },
  { value: "valencia", label: "Valencia" },
  { value: "la-rioja", label: "La Rioja" },
] as const;

const currencyFormatter = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
  useGrouping: "always",
});

const numberFormatter = new Intl.NumberFormat("es-ES", {
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
  useGrouping: "always",
});

const CCAA_SCALES: Record<string, Bracket[] | undefined> = {};

const jointHelp: Record<string, string> = {
  marriage: "Suma los ingresos, los gastos y las retenciones de los dos. Si uno tiene nómina y el otro es autónomo, elige «Pluriactividad» en el paso A.",
  singleParent: "Solo si tienes hijos menores contigo y no convives con el otro progenitor.",
};

const Icons = {
  user: (
    <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20a8 8 0 0 1 16 0" />
    </svg>
  ),
  wallet: (
    <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="6" width="18" height="12" rx="2" />
      <path d="M16 10h5v4h-5z" />
    </svg>
  ),
  users: (
    <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="8" cy="8" r="3" />
      <circle cx="16" cy="8" r="3" />
      <path d="M2 20a6 6 0 0 1 12 0" />
      <path d="M10 20a6 6 0 0 1 12 0" />
    </svg>
  ),
  tools: (
    <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.5 7.5 20 3l1 1-4.5 5.5" />
      <path d="m3 21 9-9" />
      <path d="m9 9 6 6" />
    </svg>
  ),
  chart: (
    <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 3v18h18" />
      <path d="m7 14 4-4 3 3 5-6" />
    </svg>
  ),
  briefcase: (
    <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="7" width="18" height="12" rx="2" />
      <path d="M9 7V5a3 3 0 0 1 6 0v2" />
      <path d="M3 12h18" />
    </svg>
  ),
  bolt: (
    <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M13 2 3 14h7l-1 8 10-12h-7z" />
    </svg>
  ),
  banknote: (
    <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="6" width="18" height="12" rx="2" />
      <circle cx="12" cy="12" r="2.5" />
      <path d="M7 9h.01M17 15h.01" />
    </svg>
  ),
  home: (
    <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 11 12 4l9 7" />
      <path d="M5 10v10h14V10" />
      <path d="M9 20v-6h6v6" />
    </svg>
  ),
  meal: (
    <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 3v7a3 3 0 0 0 6 0V3" />
      <path d="M9 3v7" />
      <path d="M15 3h3a2 2 0 0 1 2 2v15" />
    </svg>
  ),
  plus: (
    <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 5v14M5 12h14" />
    </svg>
  ),
};

function formatCurrency(value: number) {
  return currencyFormatter.format(value);
}

function formatNumber(value: number) {
  return numberFormatter.format(value);
}

function formatPercent(rate: number) {
  return `${formatNumber(rate * 100)} %`;
}

function toPositiveNumber(value: string) {
  return parseNumber(value) ?? 0;
}

function clampInt(value: string, min: number, max: number) {
  const parsed = Math.floor(toPositiveNumber(value));
  return Math.max(min, Math.min(max, parsed));
}

function createId() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

/* ── Clases compartidas del sistema corporativo ───────────────── */
const fieldLabel = "block text-sm font-medium text-ink";
const fieldInput = "h-10 w-full px-3 text-sm text-ink";
const fieldHelp = "text-xs leading-relaxed text-mute";
const eyebrow = "text-xs font-semibold uppercase tracking-[0.14em] text-mute";
const panelCard = "rounded-[4px] border border-line bg-page p-5";
const noteBlock = "border-l-2 border-brand bg-surface px-4 py-3 text-xs leading-relaxed text-soft";
const mutedBlock = "border border-line bg-surface px-4 py-3 text-xs leading-relaxed text-mute";
const chipBase = "rounded-[2px] border px-3 py-1.5 text-xs font-medium transition-colors";
const chipOn = "border-ink bg-ink text-page";
const chipOff = "border-line-strong bg-page text-soft hover:border-ink";

type NumberFieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  help?: string;
  placeholder?: string;
  integer?: boolean;
  suffix?: string;
};

// type="text": con type="number" el navegador lee «18.000» como 18.
function NumberField({
  id,
  label,
  value,
  onChange,
  help,
  placeholder,
  integer = false,
  suffix,
}: NumberFieldProps) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className={fieldLabel}>
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type="text"
          inputMode={integer ? "numeric" : "decimal"}
          autoComplete="off"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onBlur={() => onChange(echoNumber(value, integer))}
          placeholder={placeholder}
          aria-describedby={help ? `${id}-help` : undefined}
          className={`${fieldInput} ${suffix ? "pr-12" : ""}`}
        />
        {suffix ? (
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-faint">
            {suffix}
          </span>
        ) : null}
      </div>
      {help ? <p id={`${id}-help`} className={fieldHelp}>{help}</p> : null}
    </div>
  );
}

type TextFieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  help?: string;
  placeholder?: string;
  listId?: string;
};

function TextField({
  id,
  label,
  value,
  onChange,
  help,
  placeholder,
  listId,
}: TextFieldProps) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className={fieldLabel}>
        {label}
      </label>
      <input
        id={id}
        type="text"
        value={value}
        list={listId}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-describedby={help ? `${id}-help` : undefined}
        className={fieldInput}
      />
      {help ? <p id={`${id}-help`} className={fieldHelp}>{help}</p> : null}
    </div>
  );
}

type SelectFieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: ReadonlyArray<{ value: string; label: string }>;
  help?: string;
};

function SelectField({ id, label, value, onChange, options, help }: SelectFieldProps) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className={fieldLabel}>
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-describedby={help ? `${id}-help` : undefined}
          className={`${fieldInput} appearance-none pr-10`}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <span aria-hidden className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-mute">
          <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="m6 8 4 4 4-4" />
          </svg>
        </span>
      </div>
      {help ? <p id={`${id}-help`} className={fieldHelp}>{help}</p> : null}
    </div>
  );
}

type RadioCardProps = {
  name: string;
  value: string;
  checked: boolean;
  onChange: () => void;
  title: string;
  description: string;
  icon: React.ReactNode;
};

function RadioCard({ name, value, checked, onChange, title, description, icon }: RadioCardProps) {
  return (
    <label className={`group relative flex cursor-pointer items-start gap-3 rounded-[4px] border p-4 text-sm transition-colors focus-within:ring-2 focus-within:ring-brand/70 ${
      checked ? "border-ink bg-surface" : "border-line bg-page hover:border-ink"
    }`}>
      <input type="radio" name={name} value={value} checked={checked} onChange={onChange} className="sr-only" />
      <span className={`flex h-10 w-10 flex-none items-center justify-center border transition-colors ${
        checked ? "border-ink bg-ink text-page" : "border-line text-ink"
      }`}>{icon}</span>
      <div className="min-w-0 flex-1">
        <span className="block text-sm font-semibold text-ink">{title}</span>
        <span className="mt-0.5 block text-xs leading-relaxed text-mute">{description}</span>
      </div>
      {checked && (
        <span aria-hidden className="mt-0.5 flex-none text-brand">
          <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m4 10 4 4 8-8" />
          </svg>
        </span>
      )}
    </label>
  );
}

type ToggleProps = {
  label: string;
  description?: string;
  checked: boolean;
  onChange: () => void;
};

function Toggle({ label, description, checked, onChange }: ToggleProps) {
  return (
    <label className={`group flex cursor-pointer items-start justify-between gap-4 rounded-[4px] border p-4 text-sm transition-colors focus-within:ring-2 focus-within:ring-brand/70 ${
      checked ? "border-ink bg-surface" : "border-line bg-page hover:border-ink"
    }`}>
      <span className="min-w-0 flex-1">
        <span className="block font-semibold text-ink">{label}</span>
        {description ? <span className="mt-0.5 block text-xs leading-relaxed text-mute">{description}</span> : null}
      </span>
      <span aria-hidden className={`mt-0.5 flex h-5 w-5 flex-none items-center justify-center border transition-colors ${
        checked ? "border-ink bg-ink text-page" : "border-line-strong bg-page text-transparent"
      }`}>
        <svg viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="m4 10 4 4 8-8" />
        </svg>
      </span>
      <input type="checkbox" checked={checked} onChange={onChange} className="sr-only" />
    </label>
  );
}

type SummaryRowProps = {
  label: string;
  value: string;
};

function SummaryRow({ label, value }: SummaryRowProps) {
  return (
    <div className="flex items-center justify-between gap-4 py-2.5 text-sm first:pt-0 last:pb-0">
      <span className="text-mute">{label}</span>
      <span className="font-semibold tabular-nums text-ink">{value}</span>
    </div>
  );
}

function IconBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex h-10 w-10 flex-none items-center justify-center border border-line text-ink">
      {children}
    </span>
  );
}

type StepHeaderProps = {
  stepId: string;
  title: string;
  description: string;
  icon: React.ReactNode;
};

function StepHeader({ stepId, title, description, icon }: StepHeaderProps) {
  return (
    <div className="flex items-start gap-4 border-b border-line pb-5">
      <div className="flex h-10 w-10 flex-none items-center justify-center border border-line text-brand">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-mute">Paso {stepId}</p>
        {/* h2, no h4: el encabezado anterior de la página es el h1 y no hay nivel intermedio.
            Mismas clases, así que el aspecto no cambia. */}
        <h2 className="text-lg font-semibold leading-snug tracking-tight text-ink">{title}</h2>
        <p className="mt-1.5 text-sm leading-relaxed text-soft">{description}</p>
      </div>
    </div>
  );
}

export default function Calculator() {
  const panel = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [situation, setSituation] = useState<Situation>("employee");
  const [year, setYear] = useState<TaxYear>(TAX_YEARS[0]);
  const [region, setRegion] = useState("comun");
  const [ccaa, setCcaa] = useState("");
  const [error, setError] = useState<string | null>(null);

  const [workGross, setWorkGross] = useState("");
  const [workWithhold, setWorkWithhold] = useState("");
  const [workSs, setWorkSs] = useState("");
  const [workExpenses, setWorkExpenses] = useState("");
  const [otherPayers, setOtherPayers] = useState<OtherPayer[]>([]);
  const [savingsIncome, setSavingsIncome] = useState("");
  const [savingsWithhold, setSavingsWithhold] = useState("");

  const [autoIncome, setAutoIncome] = useState("");
  const [autoExpenses, setAutoExpenses] = useState("");
  const [autoWithhold, setAutoWithhold] = useState("");
  const [autoModelo130, setAutoModelo130] = useState("");
  const [autonomoMode, setAutonomoMode] = useState<"directa" | "modulos">("directa");
  const [modulosMode, setModulosMode] = useState<"simple" | "asistido">("simple");
  const [modulosNetAnnual, setModulosNetAnnual] = useState("");
  const [modulosQuarter, setModulosQuarter] = useState("1");
  const [modulosDays, setModulosDays] = useState("");
  const [modulosNetProrated, setModulosNetProrated] = useState(false);
  const [modulosPayments131, setModulosPayments131] = useState("");
  const [modulosRetentions, setModulosRetentions] = useState("");
  const [modulosWithholdingApplies, setModulosWithholdingApplies] = useState(false);
  const [modulosWithholdingBase, setModulosWithholdingBase] = useState("");
  const [modulosEmployeeCount, setModulosEmployeeCount] = useState("0");
  const [modulosIncomeTotal, setModulosIncomeTotal] = useState("");
  const [modulosInvoiceTotal, setModulosInvoiceTotal] = useState("");
  const [modulosActivityQuery, setModulosActivityQuery] = useState("");
  const [modulosActivityIae, setModulosActivityIae] = useState("");
  const [modulosModuleValues, setModulosModuleValues] = useState<Record<string, string>>({});
  const [modulosIndexValues, setModulosIndexValues] = useState<Record<string, string>>({});
  const [modulosMinorations, setModulosMinorations] = useState("");
  const [modulosAmortizations, setModulosAmortizations] = useState("");
  const [retaMode, setRetaMode] = useState<RetaMode>("annual");
  const [retaAnnual, setRetaAnnual] = useState("");
  const [retaMonthly, setRetaMonthly] = useState("");

  const [age, setAge] = useState("30");
  const [spouseAge, setSpouseAge] = useState("");
  const [jointType, setJointType] = useState("individual");
  const [dependents, setDependents] = useState("0");
  const [dependentsUnder3, setDependentsUnder3] = useState("0");
  const [dependentsSharedChoice, setDependentsShared] = useState("");
  const dependentsShared = dependentsSharedChoice || (jointType === "singleParent" ? "alone" : "shared");
  const [otherIncome, setOtherIncome] = useState("");

  const [officeArea, setOfficeArea] = useState("");
  const [homeArea, setHomeArea] = useState("");
  const [homeSupplies, setHomeSupplies] = useState("");
  const [includeOffice, setIncludeOffice] = useState(false);

  const [mealsSpainNoOvernight, setMealsSpainNoOvernight] = useState("");
  const [mealsSpainOvernight, setMealsSpainOvernight] = useState("");
  const [mealsAbroadNoOvernight, setMealsAbroadNoOvernight] = useState("");
  const [mealsAbroadOvernight, setMealsAbroadOvernight] = useState("");
  const [includeMeals, setIncludeMeals] = useState(false);

  const rules = getRules(year);
  const showWork = situation === "employee" || situation === "pluri";
  const showAutonomo = situation === "autonomo" || situation === "pluri";
  const isModulos = showAutonomo && autonomoMode === "modulos";
  const modulosDataset = useMemo(() => getModulosDataset(year), [year]);
  const modulosActivities = modulosDataset.activities;
  const modulosActivity = useMemo<ModulosActivity | null>(() => {
    if (!modulosActivityIae) return null;
    return modulosActivities.find((activity) => activity.iae === modulosActivityIae) ?? null;
  }, [modulosActivityIae, modulosActivities]);

  const otherTotals = useMemo(() => {
    return otherPayers.reduce(
      (acc, payer) => {
        acc.gross += toPositiveNumber(payer.gross);
        acc.withhold += toPositiveNumber(payer.withhold);
        acc.ss += toPositiveNumber(payer.ss);
        return acc;
      },
      { gross: 0, withhold: 0, ss: 0 },
    );
  }, [otherPayers]);

  const workGrossTotal = toPositiveNumber(workGross) + otherTotals.gross;
  const workWithholdTotal = toPositiveNumber(workWithhold) + otherTotals.withhold;
  const workSsTotal = toPositiveNumber(workSs) + otherTotals.ss;
  const modulosDaysValue = parseNumber(modulosDays);
  const modulosActivityOptions = useMemo(() => {
    return modulosActivities.map((activity) => `${activity.iae} - ${activity.name}`);
  }, [modulosActivities]);
  const modulosModuleValuesNumeric = useMemo(() => {
    if (!modulosActivity) return {};
    return modulosActivity.modules.reduce<Record<string, number>>((acc, module) => {
      acc[module.key] = toPositiveNumber(modulosModuleValues[module.key] ?? "");
      return acc;
    }, {});
  }, [modulosActivity, modulosModuleValues]);
  const modulosAssistedResult = useMemo(() => {
    if (!modulosActivity) return null;
    return calculateModulosAssisted({
      year,
      activity: modulosActivity,
      moduleValues: modulosModuleValuesNumeric,
      indexValues: modulosIndexValues,
      daysActive: modulosDaysValue,
      minorations: toPositiveNumber(modulosMinorations),
      amortizations: toPositiveNumber(modulosAmortizations),
    });
  }, [
    modulosActivity,
    year,
    modulosModuleValuesNumeric,
    modulosIndexValues,
    modulosDaysValue,
    modulosMinorations,
    modulosAmortizations,
  ]);
  const modulosSimpleResult = useMemo(() => {
    return calculateModulosSimple({
      year,
      netAnnual: toPositiveNumber(modulosNetAnnual),
      quarter: modulosQuarter === "4" ? 4 : 1,
      daysActive: modulosDaysValue,
      isProrated: modulosNetProrated,
    });
  }, [year, modulosNetAnnual, modulosQuarter, modulosDaysValue, modulosNetProrated]);
  const modulosResult = modulosMode === "simple" ? modulosSimpleResult : modulosAssistedResult;
  const modulosNetValue = isModulos ? (modulosResult?.net ?? 0) : 0;
  const modulosWithholdingManual = toPositiveNumber(modulosRetentions);
  const modulosWithholdingManualProvided = modulosRetentions.trim() !== "";
  const modulosWithholdingEstimate = modulosWithholdingApplies
    ? estimateWithholding1Percent(toPositiveNumber(modulosWithholdingBase))
    : 0;
  const modulosWithholdingTotal = modulosWithholdingManualProvided ? modulosWithholdingManual : modulosWithholdingEstimate;
  const modulosPaymentsManual = toPositiveNumber(modulosPayments131);
  const modulosPaymentsManualProvided = modulosPayments131.trim() !== "";
  const modulosEmployeesValue = modulosMode === "simple"
    ? toPositiveNumber(modulosEmployeeCount)
    : (modulosModuleValuesNumeric.personal_asalariado ?? 0);
  const modulosPaymentsEstimate = modulosResult
    ? estimateModelo131Payments(modulosResult, modulosEmployeesValue, year, modulosWithholdingTotal)
    : 0;
  const modulosPaymentsTotal = modulosPaymentsManualProvided ? modulosPaymentsManual : modulosPaymentsEstimate;

  const officeDeduction = useMemo(() => {
    const supplies = toPositiveNumber(homeSupplies);
    const office = toPositiveNumber(officeArea);
    const home = toPositiveNumber(homeArea);
    if (!supplies || !office || !home || office > home) return 0;
    return supplies * (office / home) * 0.3;
  }, [homeSupplies, officeArea, homeArea]);

  const mealsDeduction = useMemo(() => {
    const limits = rules.mealLimits;
    const spainNo = toPositiveNumber(mealsSpainNoOvernight);
    const spainOver = toPositiveNumber(mealsSpainOvernight);
    const abroadNo = toPositiveNumber(mealsAbroadNoOvernight);
    const abroadOver = toPositiveNumber(mealsAbroadOvernight);
    return spainNo * limits.spainNoOvernight
      + spainOver * limits.spainOvernight
      + abroadNo * limits.abroadNoOvernight
      + abroadOver * limits.abroadOvernight;
  }, [mealsSpainNoOvernight, mealsSpainOvernight, mealsAbroadNoOvernight, mealsAbroadOvernight, rules]);

  const modulosQuartersDiffer = new Set(rules.modulos.installmentReductions).size > 1;

  const helpersTotal = autonomoMode === "directa" ? (includeOffice ? officeDeduction : 0) + (includeMeals ? mealsDeduction : 0) : 0;
  const autoExpensesTotal = autonomoMode === "directa" ? toPositiveNumber(autoExpenses) + helpersTotal : 0;

  const retaAnnualValue = retaMode === "monthly" ? toPositiveNumber(retaMonthly) * 12 : toPositiveNumber(retaAnnual);
  const retaValue = autonomoMode === "directa" ? retaAnnualValue : 0;
  const dependentsUnder3Count = clampInt(dependentsUnder3, 0, 20);
  const dependentsCount = clampInt(dependents, dependentsUnder3Count, 20);

  const regionalScale = ccaa ? CCAA_SCALES[ccaa] : undefined;

  const autoIncomeValue = autonomoMode === "modulos" ? modulosNetValue : toPositiveNumber(autoIncome);
  const canCalculate = region === "comun" && ((showWork && workGrossTotal > 0) || (showAutonomo && autoIncomeValue !== 0) || toPositiveNumber(savingsIncome) > 0);

  const taxInput = useMemo<TaxInput>(() => {
    return {
      year,
      regionalScale,
      savingsIncome: toPositiveNumber(savingsIncome),
      savingsWithhold: toPositiveNumber(savingsWithhold),
      work: showWork
        ? {
            gross: workGrossTotal,
            withhold: workWithholdTotal,
            ss: workSsTotal,
            otherExpenses: toPositiveNumber(workExpenses),
          }
        : null,
      autonomo: showAutonomo
        ? isModulos
          ? {
              income: 0,
              expenses: 0,
              withhold: modulosWithholdingTotal,
              modelo130: modulosPaymentsTotal,
              reta: 0,
              mode: "modulos",
              netOverride: modulosNetValue,
            }
          : {
              income: toPositiveNumber(autoIncome),
              expenses: autoExpensesTotal,
              withhold: toPositiveNumber(autoWithhold),
              modelo130: toPositiveNumber(autoModelo130),
              reta: retaValue,
              mode: "directa",
            }
        : null,
      personal: {
        age: Math.floor(toPositiveNumber(age)),
        spouseAge: Math.floor(toPositiveNumber(spouseAge)),
        dependents: dependentsCount,
        dependentsUnder3: dependentsUnder3Count,
        dependentsShared: dependentsShared === "shared",
        jointType: jointType as "individual" | "marriage" | "singleParent",
        otherIncome: toPositiveNumber(otherIncome),
      },
    };
  }, [
    year,
    regionalScale,
    savingsIncome,
    savingsWithhold,
    showWork,
    showAutonomo,
    workGrossTotal,
    workWithholdTotal,
    workSsTotal,
    workExpenses,
    autoIncome,
    autoExpensesTotal,
    autoWithhold,
    autoModelo130,
    retaValue,
    isModulos,
    modulosWithholdingTotal,
    modulosPaymentsTotal,
    modulosNetValue,
    age,
    spouseAge,
    dependentsCount,
    dependentsUnder3Count,
    dependentsShared,
    jointType,
    otherIncome,
  ]);

  const result = useMemo(() => {
    if (!canCalculate) return null;
    return calculateTax(taxInput);
  }, [canCalculate, taxInput]);

  const warnings = useMemo(() => {
    const list: string[] = [];
    if (region !== "comun") {
      list.push("País Vasco y Navarra tienen su propio impuesto: esta calculadora solo cubre el régimen común (AEAT).");
    }
    if (isModulos) {
      const { maxIncome, maxBusinessIncome } = rules.modulos;
      list.push("En módulos, el rendimiento sale de los parámetros de la actividad, no de los ingresos y gastos reales.");
      if (toPositiveNumber(modulosIncomeTotal) > maxIncome) {
        list.push(`Con más de ${formatNumber(maxIncome)} EUR de ingresos al año, quedas fuera de módulos el año siguiente.`);
      }
      if (toPositiveNumber(modulosInvoiceTotal) > maxBusinessIncome) {
        list.push(`Con más de ${formatNumber(maxBusinessIncome)} EUR facturados a empresas o profesionales, quedas fuera de módulos el año siguiente.`);
      }
      const staff = (modulosModuleValuesNumeric.personal_asalariado ?? 0) + (modulosModuleValuesNumeric.personal_no_asalariado ?? 0);
      if (modulosMode === "asistido" && modulosActivity?.maxStaff && staff > modulosActivity.maxStaff) {
        list.push(`Esta actividad admite como máximo ${modulosActivity.maxStaff} personas, contando al titular, para seguir en módulos.`);
      }
      if (modulosMode === "asistido" && modulosIndexValues.pequena_dimension?.startsWith("sin-") && (modulosModuleValuesNumeric.personal_asalariado ?? 0) > 0) {
        list.push("Has puesto personal asalariado y el índice «sin asalariados»: con una o dos personas contratadas es 0,90.");
      }
    }
    if (showAutonomo && helpersTotal > 0) {
      list.push("Has sumado suministros o manutención: revisa que los importes sean correctos y se puedan justificar.");
    }
    if (result && dependentsCount > 0) {
      list.push("Aquí no se calculan otras ayudas por hijos: la deducción por maternidad (si alguno tuvo menos de 3 años en algún mes del año), la de familia numerosa y la de familia monoparental con dos hijos.");
    }
    if (result?.warnings?.length) {
      list.push(...result.warnings);
    }
    return list;
  }, [
    region,
    showAutonomo,
    helpersTotal,
    isModulos,
    rules,
    modulosMode,
    modulosActivity,
    modulosModuleValuesNumeric,
    modulosIndexValues,
    modulosIncomeTotal,
    modulosInvoiceTotal,
    dependentsCount,
    result,
  ]);

  function addOtherPayer() {
    setOtherPayers((prev) => [...prev, { id: createId(), gross: "", withhold: "", ss: "" }]);
  }

  function updateOtherPayer(id: string, field: keyof Omit<OtherPayer, "id">, value: string) {
    setOtherPayers((prev) => prev.map((payer) => (payer.id === id ? { ...payer, [field]: value } : payer)));
  }

  function removeOtherPayer(id: string) {
    setOtherPayers((prev) => prev.filter((payer) => payer.id !== id));
  }

  function handleModulosActivityChange(value: string) {
    setModulosActivityQuery(value);
    const iae = value.split(" - ")[0]?.trim();
    if (modulosActivities.some((activity) => activity.iae === iae)) {
      setModulosActivityIae(iae);
    } else {
      setModulosActivityIae("");
    }
  }

  function validateStep(current: number) {
    if (current === 1) {
      if (showWork && workGrossTotal <= 0 && !(situation === "employee" && toPositiveNumber(savingsIncome) > 0)) {
        return "Introduce el salario bruto anual para cuenta ajena.";
      }
      if (showAutonomo) {
        if (autonomoMode === "directa" && toPositiveNumber(autoIncome) <= 0 && !(showWork && workGrossTotal > 0 && autoExpensesTotal + retaValue > 0)) {
          return "Introduce los ingresos anuales de autónomo.";
        }
        if (autonomoMode === "modulos") {
          if (modulosMode === "simple" && toPositiveNumber(modulosNetAnnual) <= 0) {
            return "Introduce el rendimiento neto anual para módulos.";
          }
          if (modulosMode === "asistido" && !modulosActivity) {
            return "Selecciona una actividad IAE para el modo asistido.";
          }
        }
      }
    }
    if (current === 2) {
      if (toPositiveNumber(age) <= 0 || toPositiveNumber(age) > 120 || (jointType === "marriage" && toPositiveNumber(spouseAge) > 120)) {
        return "Introduce una edad válida.";
      }
    }
    return null;
  }

  function goTo(next: number) {
    flushSync(() => {
      setError(null);
      setStep(next);
    });
    panel.current?.focus({ preventScroll: true });
    panel.current?.scrollIntoView();
  }

  function goNext() {
    const message = validateStep(step);
    if (message) {
      setError(message);
      return;
    }
    goTo(Math.min(step + 1, steps.length - 1));
  }

  function goBack() {
    goTo(Math.max(step - 1, 0));
  }

  const nextLabel = step === steps.length - 2 ? "Ver resultado" : "Siguiente";
  const progress = Math.round((step / (steps.length - 1)) * 100);
  const autonomoLabel = autonomoMode === "modulos" ? "módulos" : "directa";
  const situationLabel =
    situation === "employee"
      ? "Cuenta ajena"
      : situation === "autonomo"
        ? `Autónomo (${autonomoLabel})`
        : `Pluriactividad (${autonomoLabel})`;

  return (
    <div className="grid gap-5 sm:gap-6 xl:grid-cols-[220px_minmax(0,1fr)_340px] items-start">
      <nav className="order-1 min-w-0 xl:order-none">
        <div className="rounded-[4px] border border-line bg-page">
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <p className={eyebrow}>Pasos</p>
            <span className="text-xs font-semibold tabular-nums text-mute">{progress}%</span>
          </div>
          <ul className="divide-y divide-line">
            {steps.map((s, index) => {
              const isActive = index === step;
              const isDone = index < step;
              return (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => { setError(null); setStep(index); }}
                    className={`flex w-full items-center gap-3 px-4 py-3 text-left transition-colors ${
                      isActive ? "bg-surface" : "hover:bg-surface"
                    }`}
                    aria-current={isActive ? "step" : undefined}
                  >
                    <span className={`flex h-7 w-7 flex-none items-center justify-center border text-[11px] font-semibold transition-colors ${
                      isActive
                        ? "border-ink bg-ink text-page"
                        : isDone
                          ? "border-ink text-ink"
                          : "border-line text-mute"
                    }`}>
                      {isDone ? (
                        <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="m4 10 4 4 8-8" />
                        </svg>
                      ) : s.id}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className={`truncate text-sm font-medium ${isActive ? "text-ink" : "text-soft"}`}>{s.title}</p>
                      <p className="truncate text-xs text-mute">{s.summary}</p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-mute">Sin registro. Datos calculados en tu navegador.</p>
      </nav>

      <div ref={panel} tabIndex={-1} role="group" aria-label={`Paso ${steps[step].id}: ${steps[step].title}`} className="order-2 min-w-0 scroll-mt-24 outline-none xl:order-none">
        <div className="rounded-[4px] border border-line bg-page">
          {/* Cabecera del panel con progreso */}
          <div className="border-b border-line">
            <div className="flex items-center justify-between gap-4 px-5 py-4">
              <div className="min-w-0">
                <p className={eyebrow}>Paso {steps[step].id} de {steps.length}</p>
                <p className="mt-1 truncate text-base font-semibold tracking-tight text-ink">{steps[step].title}</p>
              </div>
              <span className="flex-none text-xs font-semibold tabular-nums text-mute">{progress}%</span>
            </div>
            <div aria-hidden className="h-0.5 w-full bg-line">
              <div className="h-full bg-brand transition-[width] duration-300" style={{ width: `${progress}%` }} />
            </div>
          </div>

          <div className="p-5 sm:p-6 space-y-6">
            <div className="space-y-6">
            {step === 0 && (
            <div className="space-y-6">
              <StepHeader
                stepId="A"
                title="Situación"
                description="Define tu escenario fiscal y la residencia para orientar el cálculo."
                icon={Icons.user}
              />
              <fieldset className="grid gap-3 xl:grid-cols-3">
                <legend className="sr-only">Situación</legend>
                <RadioCard
                  name="situation"
                  value="employee"
                  checked={situation === "employee"}
                  onChange={() => setSituation("employee")}
                  title="Cuenta ajena"
                  description="Solo nómina y retenciones."
                  icon={Icons.briefcase}
                />
                <RadioCard
                  name="situation"
                  value="autonomo"
                  checked={situation === "autonomo"}
                  onChange={() => setSituation("autonomo")}
                  title="Autónomo"
                  description="Directa o módulos."
                  icon={Icons.bolt}
                />
                <RadioCard
                  name="situation"
                  value="pluri"
                  checked={situation === "pluri"}
                  onChange={() => setSituation("pluri")}
                  title="Pluriactividad"
                  description="Combina nómina y actividad."
                  icon={Icons.users}
                />
              </fieldset>

              <div className="grid gap-4 xl:grid-cols-2">
                <SelectField
                  id="tax-year"
                  label="Año fiscal"
                  value={String(year)}
                  onChange={(value) => setYear(Number(value) as TaxYear)}
                  options={TAX_YEARS.map((option) => ({ value: String(option), label: String(option) }))}
                />
                <SelectField
                  id="region"
                  label="Residencia fiscal"
                  value={region}
                  onChange={setRegion}
                  options={[
                    { value: "comun", label: "Régimen común (AEAT)" },
                    { value: "foral", label: "Foral (País Vasco y Navarra)" },
                  ]}
                />
              </div>

              <SelectField
                id="ccaa"
                label="Comunidad autónoma (opcional)"
                value={ccaa}
                onChange={setCcaa}
                options={ccaaOptions}
                help="Todavía no cambia el resultado: la parte autonómica se calcula con la escala general, la misma para todas."
              />

              {region !== "comun" ? (
                <div className="border-l-2 border-brand bg-surface px-4 py-3 text-sm leading-relaxed text-soft">
                  País Vasco y Navarra tienen su propio impuesto: esta calculadora solo cubre el régimen común (AEAT).
                </div>
              ) : null}
            </div>
          )}
            {step === 1 && (
            <div className="space-y-6">
              <StepHeader
                stepId="B"
                title="Ingresos y retenciones"
                description="Completa los importes anuales. Si un campo no aplica, déjalo en blanco."
                icon={Icons.wallet}
              />

              {/* Los dos paneles van apilados: en dos columnas la fila de pagadores se salía de la tarjeta
                  y los importes de cinco cifras quedaban cortados en sus campos. */}
              <div className="grid gap-4">
                {showWork ? (
                  <div className={panelCard}>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <IconBadge>{Icons.briefcase}</IconBadge>
                      <div>
                        <h5 aria-level={3} className="text-base font-semibold tracking-tight text-ink">Cuenta ajena</h5>
                        <p className="mt-0.5 text-xs leading-relaxed text-mute">Incluye nómina principal y otros pagadores.</p>
                      </div>
                    </div>
                    <span className={eyebrow}>Nómina</span>
                  </div>

                    <div className="mt-4 grid gap-4 xl:grid-cols-2">
                      <NumberField id="work-gross" label="Salario bruto anual" value={workGross} onChange={setWorkGross} suffix="EUR" />
                      <NumberField id="work-withhold" label="Retenciones IRPF (total anual)" value={workWithhold} onChange={setWorkWithhold} suffix="EUR" />
                      <NumberField id="work-ss" label="Cotizaciones SS trabajador" value={workSs} onChange={setWorkSs} suffix="EUR" />
                      <NumberField
                        id="work-expenses"
                        label="Sindicato, colegio y defensa jurídica"
                        value={workExpenses}
                        onChange={setWorkExpenses}
                        help={`Aparte de los ${formatNumber(rules.generalWorkExpense)} EUR generales, que ya se restan. Topes: colegio obligatorio, 500 EUR; defensa jurídica, 300 EUR.`}
                        suffix="EUR"
                      />
                    </div>

                    <div className="mt-5 space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-sm font-semibold text-ink">Otros pagadores (opcional)</p>
                        <Button variant="ghost" size="sm" onClick={addOtherPayer}>
                          {Icons.plus}
                          Agregar pagador
                        </Button>
                      </div>
                      {otherPayers.length === 0 ? (
                        <p className="text-xs leading-relaxed text-mute">
                        Usa esta sección si tuviste más de un pagador durante el año.
                        </p>
                      ) : (
                        <div className="space-y-3">
                          {otherPayers.map((payer, index) => (
                            <div key={payer.id} role="group" aria-label={`Pagador ${index + 2}`} className="grid gap-3 xl:grid-cols-[1fr_1fr_1fr_auto] items-end">
                              <NumberField
                                id={`payer-${payer.id}-gross`}
                                label={`Pagador ${index + 2} - bruto`}
                                value={payer.gross}
                                onChange={(value) => updateOtherPayer(payer.id, "gross", value)}
                                suffix="EUR"
                              />
                              <NumberField
                                id={`payer-${payer.id}-withhold`}
                                label="Retenciones"
                                value={payer.withhold}
                                onChange={(value) => updateOtherPayer(payer.id, "withhold", value)}
                                suffix="EUR"
                              />
                              <NumberField
                                id={`payer-${payer.id}-ss`}
                                label="SS trabajador"
                                value={payer.ss}
                                onChange={(value) => updateOtherPayer(payer.id, "ss", value)}
                                suffix="EUR"
                              />
                              <button
                                type="button"
                                onClick={() => removeOtherPayer(payer.id)}
                                className="h-10 rounded-[2px] border border-line-strong px-3 text-xs font-medium text-soft transition-colors hover:border-ink hover:text-ink"
                              >
                                Quitar
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {otherPayers.length > 0 ? (
                      <div className={`mt-4 ${mutedBlock}`}>
                        Totales extras: {formatCurrency(otherTotals.gross)} bruto, {formatCurrency(otherTotals.withhold)} retenciones, {formatCurrency(otherTotals.ss)} SS.
                      </div>
                    ) : null}
                  </div>
                ) : null}

                {showAutonomo ? (
                  <div className={panelCard}>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <IconBadge>{Icons.bolt}</IconBadge>
                      <div>
                        <h5 aria-level={3} className="text-base font-semibold tracking-tight text-ink">Autónomo</h5>
                        <p className="mt-0.5 text-xs leading-relaxed text-mute">Selecciona si tributas en estimación directa o por módulos.</p>
                      </div>
                    </div>
                    <span className={eyebrow}>Actividad</span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setAutonomoMode("directa")}
                      aria-pressed={autonomoMode === "directa"}
                      className={`${chipBase} ${autonomoMode === "directa" ? chipOn : chipOff}`}
                    >
                      Estimación directa simplificada
                    </button>
                    <button
                      type="button"
                      onClick={() => setAutonomoMode("modulos")}
                      aria-pressed={autonomoMode === "modulos"}
                      className={`${chipBase} ${autonomoMode === "modulos" ? chipOn : chipOff}`}
                    >
                      Módulos (estimación objetiva)
                    </button>
                  </div>

                  {autonomoMode === "directa" ? (
                    <div className="mt-4 space-y-4">
                      <div className="grid gap-4 xl:grid-cols-2">
                        <NumberField id="auto-income" label="Ingresos íntegros (sin IVA)" value={autoIncome} onChange={setAutoIncome} suffix="EUR" />
                        <NumberField
                          id="auto-expenses"
                          label="Gastos deducibles (total anual)"
                          value={autoExpenses}
                          onChange={setAutoExpenses}
                          suffix="EUR"
                          help="Incluye gastos afectos y justificados. Los suministros y la manutención se suman en el paso D."
                        />
                        <NumberField id="auto-withhold" label="Retenciones en facturas (IRPF)" value={autoWithhold} onChange={setAutoWithhold} suffix="EUR" />
                        <NumberField id="auto-modelo130" label="Pagos fraccionados Modelo 130" value={autoModelo130} onChange={setAutoModelo130} suffix="EUR" />
                      </div>

                      <div className="grid gap-3 xl:grid-cols-2">
                        <div className="space-y-2">
                          <p className="text-sm font-semibold text-ink">Cuota RETA</p>
                          <div className="flex flex-wrap gap-2">
                            <button
                              type="button"
                              onClick={() => setRetaMode("annual")}
                              aria-pressed={retaMode === "annual"}
                              className={`${chipBase} ${retaMode === "annual" ? chipOn : chipOff}`}
                            >
                              Total anual
                            </button>
                            <button
                              type="button"
                              onClick={() => setRetaMode("monthly")}
                              aria-pressed={retaMode === "monthly"}
                              className={`${chipBase} ${retaMode === "monthly" ? chipOn : chipOff}`}
                            >
                              Estimar con cuota mensual
                            </button>
                          </div>
                        </div>
                        {retaMode === "annual" ? (
                          <NumberField id="auto-reta-annual" label="Total anual pagado" value={retaAnnual} onChange={setRetaAnnual} suffix="EUR" />
                        ) : (
                          <NumberField
                            id="auto-reta-monthly"
                            label="Cuota mensual estimada"
                            value={retaMonthly}
                            onChange={setRetaMonthly}
                            suffix="EUR"
                            help="Multiplicamos la cuota mensual por 12."
                          />
                        )}
                      </div>

                      <div className={noteBlock}>
                        Gastos totales, con suministros y manutención: {formatCurrency(autoExpensesTotal)}.
                      </div>
                    </div>
                  ) : (
                    <div className="mt-4 space-y-4">
                      <div className={noteBlock}>
                        En módulos, el beneficio se calcula por parámetros objetivos. El 1% en factura es una retención a cuenta, no el impuesto final.
                      </div>

                      <div className="grid gap-4 xl:grid-cols-2">
                        <div className="space-y-2">
                          <p className="text-sm font-semibold text-ink">Modo de entrada</p>
                          <div className="flex flex-wrap gap-2">
                            <button
                              type="button"
                              onClick={() => setModulosMode("simple")}
                              aria-pressed={modulosMode === "simple"}
                              className={`${chipBase} ${modulosMode === "simple" ? chipOn : chipOff}`}
                            >
                              Simple (recomendado)
                            </button>
                            <button
                              type="button"
                              onClick={() => setModulosMode("asistido")}
                              aria-pressed={modulosMode === "asistido"}
                              className={`${chipBase} ${modulosMode === "asistido" ? chipOn : chipOff}`}
                            >
                              Asistido
                            </button>
                          </div>
                          <p className={fieldHelp}>El modo simple usa tu rendimiento anual del Modelo 131. No sirve para actividades agrícolas, ganaderas ni forestales.</p>
                        </div>
                      </div>

                      {modulosMode === "simple" ? (
                        <div className="space-y-4">
                          <div className="grid gap-4 xl:grid-cols-2">
                            <NumberField
                              id="modulos-net-annual"
                              label="Rendimiento neto anual a efectos de pago fraccionado"
                              value={modulosNetAnnual}
                              onChange={setModulosNetAnnual}
                              suffix="EUR"
                            />
                            {modulosQuartersDiffer ? (
                              <SelectField
                                id="modulos-quarter"
                                label="Trimestre del que sale ese dato"
                                value={modulosQuarter}
                                onChange={setModulosQuarter}
                                options={[
                                  { value: "1", label: "Primero, segundo o tercero" },
                                  { value: "4", label: "Cuarto" },
                                ]}
                                help={`En ${year} el cuarto ya lleva la reducción del ${formatPercent(rules.modulos.generalReduction)}; los otros, la del ${formatPercent(rules.modulos.installmentReductions[0])}.`}
                              />
                            ) : null}
                            <NumberField
                              id="modulos-days"
                              label="Días de actividad en el año"
                              value={modulosDays}
                              onChange={setModulosDays}
                              placeholder={String(daysInYear(year))}
                              help="Vacío, cuenta el año entero."
                              integer
                            />
                          </div>
                          <Toggle
                            label="El rendimiento ya está prorrateado por días"
                            description="Si es así, no se prorratea de nuevo."
                            checked={modulosNetProrated}
                            onChange={() => setModulosNetProrated((prev) => !prev)}
                          />
                        </div>
                      ) : (
                        <div className="space-y-4">
                          <TextField
                            id="modulos-activity"
                            label="Buscar actividad (IAE + nombre)"
                            value={modulosActivityQuery}
                            onChange={handleModulosActivityChange}
                            listId="modulos-activity-list"
                            placeholder="Ej: 659.4 - Quioscos"
                            help="Selecciona un epígrafe para desplegar los módulos."
                          />
                          <datalist id="modulos-activity-list">
                            {modulosActivityOptions.map((option) => (
                              <option key={option} value={option} />
                            ))}
                          </datalist>

                          {modulosActivity ? (
                            <div className="space-y-4">
                              <div className="grid gap-4 xl:grid-cols-2">
                                {modulosActivity.modules.map((module) => (
                                  <NumberField
                                    key={module.key}
                                    id={`modulo-${module.key}`}
                                    label={module.label}
                                    value={modulosModuleValues[module.key] ?? ""}
                                    onChange={(value) => setModulosModuleValues((prev) => ({ ...prev, [module.key]: value }))}
                                    suffix={module.unit}
                                  />
                                ))}
                              </div>

                              {modulosActivity.indices?.length ? (
                                <div className="grid gap-4">
                                  {modulosActivity.indices.map((index) => {
                                    const chosen =
                                      index.options.find((option) => option.value === modulosIndexValues[index.key]) ?? index.options[0];
                                    const effect =
                                      chosen.multiplier === 1 ? "No cambia el rendimiento." : `Multiplica el rendimiento por ${formatNumber(chosen.multiplier)}.`;
                                    return (
                                      <SelectField
                                        key={index.key}
                                        id={`indice-${index.key}`}
                                        label={index.label}
                                        value={chosen.value}
                                        onChange={(value) => setModulosIndexValues((prev) => ({ ...prev, [index.key]: value }))}
                                        options={index.options}
                                        help={index.help ? `${effect} ${index.help}` : effect}
                                      />
                                    );
                                  })}
                                </div>
                              ) : null}

                              <div className="grid gap-4 xl:grid-cols-2">
                                <NumberField
                                  id="modulos-minorations"
                                  label="Minoraciones por incentivos (opcional)"
                                  value={modulosMinorations}
                                  onChange={setModulosMinorations}
                                  suffix="EUR"
                                />
                                <NumberField
                                  id="modulos-amortizations"
                                  label="Amortizaciones deducibles (opcional)"
                                  value={modulosAmortizations}
                                  onChange={setModulosAmortizations}
                                  suffix="EUR"
                                />
                              </div>

                              <div className="grid gap-4 xl:grid-cols-2">
                                <NumberField
                                  id="modulos-days-assisted"
                                  label="Días de actividad en el año"
                                  value={modulosDays}
                                  onChange={setModulosDays}
                                  placeholder={String(daysInYear(year))}
                                  help="Vacío, cuenta el año entero. Escribe personas (1 = 1.800 horas al año) y superficie como si abrieras todo el año: se prorratean por estos días. La electricidad, la consumida."
                                  integer
                                />
                              </div>
                            </div>
                          ) : (
                            <div className={mutedBlock}>
                              De momento solo está el quiosco de prensa (659.4). Para otras actividades, usa el modo simple.
                            </div>
                          )}
                        </div>
                      )}

                      <div className="rounded-[4px] border border-line bg-page p-4">
                        <div className="flex items-center gap-2">
                          <span className={eyebrow}>Pagos a cuenta</span>
                        </div>
                        <div className="mt-3 grid gap-4 xl:grid-cols-2">
                          <NumberField
                            id="modulos-payments"
                            label="Pagos Modelo 131 ingresados (opcional)"
                            value={modulosPayments131}
                            onChange={setModulosPayments131}
                            suffix="EUR"
                            help="Los cuatro trimestres. Si lo dejas vacío, se estiman con el rendimiento de este año, ya restadas las retenciones."
                          />
                          <NumberField
                            id="modulos-retentions"
                            label="Retenciones IRPF soportadas (opcional)"
                            value={modulosRetentions}
                            onChange={setModulosRetentions}
                            suffix="EUR"
                          />
                          {modulosMode === "simple" ? (
                            <NumberField
                              id="modulos-employee-count-simple"
                              label="Personas asalariadas (para estimar pagos 131)"
                              value={modulosEmployeeCount}
                              onChange={setModulosEmployeeCount}
                            />
                          ) : null}
                        </div>

                        <div className="mt-3">
                          <Toggle
                            label="Mi actividad aplica retención del 1% en módulos"
                            description="Solo el transporte de mercancías por carretera (722) y las mudanzas (757)."
                            checked={modulosWithholdingApplies}
                            onChange={() => setModulosWithholdingApplies((prev) => !prev)}
                          />
                        </div>

                        {modulosWithholdingApplies ? (
                          <div className="mt-3 grid gap-4 xl:grid-cols-2">
                            <NumberField
                              id="modulos-withholding-base"
                              label="Base facturada sujeta a retención 1%"
                              value={modulosWithholdingBase}
                              onChange={setModulosWithholdingBase}
                              suffix="EUR"
                            />
                          </div>
                        ) : null}
                      </div>

                      <div className="grid gap-4 xl:grid-cols-2">
                        <NumberField
                          id="modulos-income-total"
                          label="Ingresos totales anuales (opcional)"
                          value={modulosIncomeTotal}
                          onChange={setModulosIncomeTotal}
                          suffix="EUR"
                        />
                        <NumberField
                          id="modulos-invoice-total"
                          label="Ingresos facturados a empresas/profesionales (opcional)"
                          value={modulosInvoiceTotal}
                          onChange={setModulosInvoiceTotal}
                          suffix="EUR"
                        />
                      </div>

                      <div className={noteBlock}>
                        Rendimiento estimado: {formatCurrency(modulosNetValue)}. {modulosPaymentsManualProvided ? "Pagos 131" : "Pagos 131 estimados"}: {formatCurrency(modulosPaymentsTotal)}.
                      </div>
                    </div>
                  )}
                  </div>
                ) : null}
              </div>

              <div className={panelCard}>
                <div className="flex items-start gap-3">
                  <IconBadge>{Icons.banknote}</IconBadge>
                  <div>
                    <h5 aria-level={3} className="text-base font-semibold tracking-tight text-ink">Rentas del ahorro (opcional)</h5>
                    <p className="mt-0.5 text-xs leading-relaxed text-mute">Intereses, dividendos, fondos o plusvalías.</p>
                  </div>
                </div>
                <div className="mt-3 grid gap-4 xl:grid-cols-2">
                  <NumberField id="savings" label="Base del ahorro" value={savingsIncome} onChange={setSavingsIncome} suffix="EUR" />
                  <NumberField
                    id="savings-withhold"
                    label="Retenciones del ahorro"
                    value={savingsWithhold}
                    onChange={setSavingsWithhold}
                    suffix="EUR"
                    help="Lo que ya te retuvo el banco o el fondo, normalmente el 19 %."
                  />
                </div>
              </div>
            </div>
          )}
            {step === 2 && (
            <div className="space-y-6">
              <StepHeader
                stepId="C"
                title="Familia y situación personal"
                description="Datos básicos para mínimo personal y reducciones."
                icon={Icons.users}
              />

              <div className="grid gap-4 xl:grid-cols-2">
                <NumberField id="age" label="Edad" value={age} onChange={setAge} integer suffix="años" help={`A 31 de diciembre de ${year}.`} />
                <SelectField
                  id="joint"
                  label="Tributación"
                  value={jointType}
                  onChange={setJointType}
                  options={[
                    { value: "individual", label: "Individual" },
                    { value: "marriage", label: "Conjunta (matrimonio)" },
                    { value: "singleParent", label: "Conjunta (monoparental)" },
                  ]}
                  help={jointHelp[jointType]}
                />
                {jointType === "marriage" ? (
                  <NumberField id="spouse-age" label="Edad del cónyuge" value={spouseAge} onChange={setSpouseAge} integer suffix="años" help={`A 31 de diciembre de ${year}.`} />
                ) : null}
                <NumberField
                  id="dependents"
                  label="Número de descendientes"
                  value={dependents}
                  onChange={setDependents}
                  integer
                  help={`Menores de 25 años (o con discapacidad) que viven contigo, ganan 8.000 € o menos y no presentan declaración con más de 1.800 €, a 31 de diciembre de ${year}.`}
                />
                <NumberField
                  id="dependents-under3"
                  label="Descendientes menores de 3 años"
                  value={dependentsUnder3}
                  onChange={setDependentsUnder3}
                  integer
                  help="Cuéntalos también en el número de descendientes."
                />
                {jointType !== "marriage" && dependentsCount > 0 ? (
                  <SelectField
                    id="dependents-shared"
                    label="Quién aplica el mínimo por hijos"
                    value={dependentsShared}
                    onChange={setDependentsShared}
                    options={[
                      { value: "shared", label: "A medias con el otro progenitor" },
                      { value: "alone", label: "Solo yo" },
                    ]}
                    help="A medias si los dos convivís con ellos o tenéis custodia compartida, aunque el otro no declare."
                  />
                ) : null}
              </div>

              <NumberField
                id="other-income"
                label="Otras rentas del año (alquileres, ganancias…)"
                value={otherIncome}
                onChange={setOtherIncome}
                suffix="EUR"
                help="Solo decide si te corresponden las ventajas por rentas bajas: no suma a la cuota. La actividad y el ahorro ya se cuentan."
              />
            </div>
          )}
            {step === 3 && (
            <div className="space-y-6">
              <StepHeader
                stepId="D"
                title="Suministros y manutención (opcional)"
                description="Calcula la parte que puedes deducir."
                icon={Icons.tools}
              />

              {!showAutonomo ? (
                <div className="border border-line bg-surface px-4 py-3 text-sm leading-relaxed text-soft">
                  Estos gastos solo cuentan para autónomos. Puedes avanzar sin completar esta sección.
                </div>
              ) : null}

              {isModulos ? (
                <div className="border border-line bg-surface px-4 py-3 text-sm leading-relaxed text-soft">
                  En módulos no se restan estos gastos. Puedes continuar al siguiente paso.
                </div>
              ) : null}

              {showAutonomo && !isModulos ? (
                <>
                  <div className="grid gap-4 xl:grid-cols-2">
                    <div className={panelCard}>
                      <div className="flex items-start gap-3">
                        <IconBadge>{Icons.home}</IconBadge>
                        <div>
                          <h5 aria-level={3} className="text-base font-semibold tracking-tight text-ink">Oficina en casa</h5>
                          <p className="mt-0.5 text-xs leading-relaxed text-mute">
                            Deducible = suministros x (m2 afectos / m2 vivienda) x 30%.
                          </p>
                        </div>
                      </div>
                      <div className="mt-3 grid gap-3 xl:grid-cols-2">
                        <NumberField id="office-area" label="m2 afectos" value={officeArea} onChange={setOfficeArea} />
                        <NumberField id="home-area" label="m2 vivienda" value={homeArea} onChange={setHomeArea} />
                        <div className="xl:col-span-2">
                          <NumberField
                            id="home-supplies"
                            label="Gasto anual suministros"
                            value={homeSupplies}
                            onChange={setHomeSupplies}
                            suffix="EUR"
                          />
                        </div>
                      </div>
                      <div className={`mt-3 ${mutedBlock}`}>
                        Deducible estimado: {formatCurrency(officeDeduction)}.
                      </div>
                      <div className="mt-3">
                        <Toggle
                          label="Incluir oficina en gastos deducibles"
                          description="Se suma al total de gastos de autónomo."
                          checked={includeOffice}
                          onChange={() => setIncludeOffice((prev) => !prev)}
                        />
                      </div>
                    </div>

                    <div className={panelCard}>
                      <div className="flex items-start gap-3">
                        <IconBadge>{Icons.meal}</IconBadge>
                        <div>
                          <h5 aria-level={3} className="text-base font-semibold tracking-tight text-ink">Manutención (máximos)</h5>
                          <p className="mt-0.5 text-xs leading-relaxed text-mute">
                            Es el máximo por día, no lo que gastaste. Si gastaste menos, no lo incluyas: suma lo que pagaste a los gastos del paso B.
                          </p>
                        </div>
                      </div>
                      <div className="mt-3 grid gap-3 xl:grid-cols-2">
                        <NumberField
                          id="meals-spain-no"
                          label="Días sin pernocta (España)"
                          value={mealsSpainNoOvernight}
                          onChange={setMealsSpainNoOvernight}
                          integer
                        />
                        <NumberField
                          id="meals-spain-yes"
                          label="Días con pernocta (España)"
                          value={mealsSpainOvernight}
                          onChange={setMealsSpainOvernight}
                          integer
                        />
                        <NumberField
                          id="meals-abroad-no"
                          label="Días sin pernocta (Extranjero)"
                          value={mealsAbroadNoOvernight}
                          onChange={setMealsAbroadNoOvernight}
                          integer
                        />
                        <NumberField
                          id="meals-abroad-yes"
                          label="Días con pernocta (Extranjero)"
                          value={mealsAbroadOvernight}
                          onChange={setMealsAbroadOvernight}
                          integer
                        />
                      </div>
                      <div className={`mt-3 ${mutedBlock}`}>
                        Límite deducible: {formatCurrency(mealsDeduction)}.
                      </div>
                      <div className="mt-3">
                        <Toggle
                          label="Incluir manutención en gastos deducibles"
                          description="Solo comidas en bares o restaurantes, con factura y pagadas con tarjeta u otro medio electrónico."
                          checked={includeMeals}
                          onChange={() => setIncludeMeals((prev) => !prev)}
                        />
                      </div>
                    </div>
                  </div>

                  <div className={noteBlock}>
                    Total de suministros y manutención: {formatCurrency(helpersTotal)}. Gastos totales de autónomo: {formatCurrency(autoExpensesTotal)}.
                  </div>
                </>
              ) : null}
            </div>
          )}
            {step === 4 && (
            <div className="space-y-6">
              <StepHeader
                stepId="E"
                title="Resultado"
                description="Estimación orientativa basada en los datos introducidos."
                icon={Icons.chart}
              />

              {!canCalculate ? (
                <div className="border-l-2 border-brand bg-surface px-4 py-3 text-sm leading-relaxed text-soft">
                  Completa los datos de ingresos para obtener la estimación. El cálculo está bloqueado si seleccionas régimen foral.
                </div>
              ) : null}

              {canCalculate && result ? (
                <div className="space-y-6">
                  {/* Resultado principal */}
                  <div className="border border-line bg-surface p-6 sm:p-8">
                    <p className={eyebrow}>Cuota diferencial</p>
                    <div className="mt-4 flex flex-wrap items-baseline gap-4">
                      <span className="text-4xl sm:text-5xl font-semibold tabular-nums leading-none tracking-tight text-ink">
                        {formatCurrency(Math.abs(result.cuotaDiferencial))}
                      </span>
                      <span className={`px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.12em] ${
                        result.cuotaDiferencial >= 0
                          ? "border border-ink text-ink"
                          : "border border-brand text-brand"
                      }`}>
                        {result.cuotaDiferencial >= 0 ? "A pagar" : "A devolver"}
                      </span>
                    </div>
                    <p className="mt-4 text-xs leading-relaxed text-mute">
                      Cuota líquida ({formatCurrency(result.cuotaLiquida)}) − retenciones y pagos ({formatCurrency(result.totalWithheld)})
                    </p>
                  </div>

                  {/* Desglose en cuatro bloques */}
                  <div className="grid border-t border-line sm:grid-cols-2">
                    <div className="border-b border-line py-5 sm:border-r sm:pr-6">
                      <p className={eyebrow}>Base general</p>
                      <p className="mt-2 text-2xl font-semibold tabular-nums tracking-tight text-ink">{formatCurrency(result.baseGeneralAfterJoint)}</p>
                      <p className="mt-1 text-xs text-mute">Cuota: {formatCurrency(result.quotaGeneral)}</p>
                    </div>
                    <div className="border-b border-line py-5 sm:pl-6">
                      <p className={eyebrow}>Base ahorro</p>
                      <p className="mt-2 text-2xl font-semibold tabular-nums tracking-tight text-ink">{formatCurrency(result.baseSavingsAfterJoint)}</p>
                      <p className="mt-1 text-xs text-mute">Cuota: {formatCurrency(result.quotaSavings)}</p>
                    </div>
                    <div className="border-b border-line py-5 sm:border-r sm:pr-6">
                      <p className={eyebrow}>Deducciones</p>
                      <p className="mt-2 text-2xl font-semibold tabular-nums tracking-tight text-ink">{formatCurrency(result.workDeduction)}</p>
                      <p className="mt-1 text-xs text-mute">Cuota íntegra: {formatCurrency(result.cuotaIntegra)}</p>
                    </div>
                    <div className="border-b border-line py-5 sm:pl-6">
                      <p className={eyebrow}>Pagos a cuenta</p>
                      <p className="mt-2 text-2xl font-semibold tabular-nums tracking-tight text-ink">{formatCurrency(result.totalWithheld)}</p>
                      <p className="mt-1 text-xs text-mute">Retenciones + fraccionados</p>
                    </div>
                  </div>

                  {/* Detalle del calculo */}
                  <div className="divide-y divide-line border-y border-line">
                    <details className="group">
                      <summary className="flex cursor-pointer select-none list-none items-center justify-between gap-3 py-4 text-sm font-medium text-ink [&::-webkit-details-marker]:hidden">
                        Detalle del cálculo
                        <span aria-hidden className="flex-none text-ink">
                          <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                            <path d="M10 4v12" className="group-open:hidden" />
                            <path d="M4 10h12" />
                          </svg>
                        </span>
                      </summary>
                      <div className="divide-y divide-line pb-4">
                        <SummaryRow label="Rendimiento neto trabajo" value={formatCurrency(result.workNet)} />
                        <SummaryRow label="Reducción trabajo" value={formatCurrency(result.workReduction)} />
                        <SummaryRow label="Rendimiento actividad" value={formatCurrency(result.autonomoNet)} />
                        <SummaryRow label="Gasto difícil justificación" value={formatCurrency(result.difficultJustification)} />
                        {result.lowIncomeReduction > 0 ? (
                          <SummaryRow label="Reducción por rentas de menos de 12.000 EUR" value={formatCurrency(result.lowIncomeReduction)} />
                        ) : null}
                        <SummaryRow label="Reducción conjunta aplicada" value={formatCurrency(result.jointReductionApplied)} />
                        <SummaryRow label="Mínimo personal y familiar" value={formatCurrency(result.personalMinimum)} />
                        <SummaryRow label="Cuota que ahorra el mínimo" value={formatCurrency(result.minimumQuotaGeneral + result.minimumQuotaSavings)} />
                      </div>
                    </details>

                    <details className="group">
                      <summary className="flex cursor-pointer select-none list-none items-center justify-between gap-3 py-4 text-sm font-medium text-ink [&::-webkit-details-marker]:hidden">
                        Desglose por tramos
                        <span aria-hidden className="flex-none text-ink">
                          <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                            <path d="M10 4v12" className="group-open:hidden" />
                            <path d="M4 10h12" />
                          </svg>
                        </span>
                      </summary>
                      <div className="space-y-6 pb-5">
                        <div>
                          <p className={eyebrow}>Base general</p>
                          <div className="mt-2 divide-y divide-line">
                            {result.generalScale.breakdown.map((item, index) => (
                              <div key={`general-${index}`} className="flex items-center justify-between gap-3 py-2 text-xs">
                                <span className="tabular-nums text-mute">
                                  {formatNumber(item.from)} — {item.to ? formatNumber(item.to) : "∞"}
                                </span>
                                <span className="tabular-nums text-mute">{formatPercent(item.rate)}</span>
                                <span className="font-semibold tabular-nums text-ink">{formatCurrency(item.tax)}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div>
                          <p className={eyebrow}>Base ahorro</p>
                          <div className="mt-2 divide-y divide-line">
                            {result.savingsScale.breakdown.map((item, index) => (
                              <div key={`savings-${index}`} className="flex items-center justify-between gap-3 py-2 text-xs">
                                <span className="tabular-nums text-mute">
                                  {formatNumber(item.from)} — {item.to ? formatNumber(item.to) : "∞"}
                                </span>
                                <span className="tabular-nums text-mute">{formatPercent(item.rate)}</span>
                                <span className="font-semibold tabular-nums text-ink">{formatCurrency(item.tax)}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </details>
                  </div>

                  <p className="text-xs leading-relaxed text-mute">
                    Estimación orientativa. No sustituye asesoramiento profesional. La normativa cambia cada año y en cada comunidad.
                  </p>
                </div>
              ) : null}
            </div>
          )}
        </div>

        {error ? (
          <div role="alert" className="border-l-2 border-ink bg-surface px-4 py-3 text-sm leading-relaxed text-ink">
            {error}
          </div>
        ) : null}

        <div className="flex flex-col gap-3 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between">
          <Button variant="ghost" onClick={goBack} disabled={step === 0} className="w-full sm:w-auto">
            ← Anterior
          </Button>
          {step < steps.length - 1 ? (
            <Button variant="shine" onClick={goNext} className="w-full sm:w-auto">
              {nextLabel} →
            </Button>
          ) : null}
        </div>
      </div>
    </div>
  </div>

      <aside className="order-3 min-w-0 space-y-4 lg:sticky lg:top-24 xl:order-none">
        {/* Resumen */}
        <div className="rounded-[4px] border border-line bg-page">
          <div className="border-b border-line px-4 py-3">
            <p className={eyebrow}>Resumen</p>
          </div>
          <div className="divide-y divide-line px-4 py-1">
            <SummaryRow label="Situación" value={situationLabel} />
            <SummaryRow label="Año fiscal" value={String(year)} />
            <SummaryRow label="Residencia" value={region === "comun" ? "Común (AEAT)" : "Foral"} />
            <SummaryRow label="Paso" value={`${steps[step].id} de ${steps.length}`} />
            {result && (
              <>
                <SummaryRow label="Base general" value={formatCurrency(result.baseGeneralAfterJoint)} />
                <SummaryRow label="Cuota diferencial" value={formatCurrency(result.cuotaDiferencial)} />
              </>
            )}
          </div>
        </div>

        {/* Avisos */}
        <div className="rounded-[4px] border border-line bg-page">
          <div className="border-b border-line px-4 py-3">
            <p className={eyebrow}>Avisos</p>
          </div>
          <ul className="divide-y divide-line px-4">
            {warnings.length === 0 ? (
              <li className="py-3 text-xs text-mute">Sin avisos relevantes.</li>
            ) : (
              warnings.map((warning, index) => (
                <li key={`${warning}-${index}`} className="flex items-start gap-2.5 py-3 text-xs leading-relaxed text-soft">
                  <span aria-hidden className="mt-1.5 h-px w-3 flex-none bg-brand" />
                  <span>{warning}</span>
                </li>
              ))
            )}
          </ul>
          <div className="border-t border-line px-4 py-3 text-xs leading-relaxed text-mute">
            Cálculo en tu navegador. Sin almacenamiento de datos.
          </div>
        </div>
      </aside>
    </div>
  );
}



