import modulos20242026 from "../../../data/modulos/irpf/2024-2026.json";
import { getRules, type TaxYear } from "./index";

export type ModulosModule = {
  key: string;
  label: string;
  unit: string;
  /** Cuánto del dato que se pide hace una unidad del módulo: la electricidad se pide en kWh y va de 100 en 100. */
  unitSize?: number;
  /** Se cuenta lo consumido de verdad, así que no se prorratea por días. */
  actualConsumption?: boolean;
  annualYieldPerUnit: number;
};

export type ModulosIndexOption = {
  value: string;
  label: string;
  multiplier: number;
};

export type ModulosIndex = {
  key: string;
  label: string;
  help?: string;
  options: ModulosIndexOption[];
};

export type ModulosActivity = {
  iae: string;
  name: string;
  modules: ModulosModule[];
  indices?: ModulosIndex[];
  /** Índice de exceso: no se aplica a quien ya aplica el de pequeña dimensión. */
  excess?: { over: number; multiplier: number; unlessIndex: string };
  maxStaff?: number;
};

export type ModulosDataset = {
  activities: ModulosActivity[];
};

export type ModulosAssistedInput = {
  year: TaxYear;
  activity: ModulosActivity;
  moduleValues: Record<string, number | undefined>;
  /** Opción elegida de cada índice, por su `value`. */
  indexValues?: Record<string, string | undefined>;
  daysActive?: number;
  minorations?: number;
  amortizations?: number;
};

export type ModulosSimpleInput = {
  year: TaxYear;
  netAnnual: number;
  /** Trimestre del modelo 131 del que sale el dato: en 2026 el cuarto lleva más reducción que los otros tres. */
  quarter?: 1 | 2 | 3 | 4;
  daysActive?: number;
  isProrated?: boolean;
};

export type ModulosResult = {
  /** Rendimiento de un año completo, que es el que usan los pagos trimestrales. */
  annual: number;
  /** Parte del año con actividad. */
  share: number;
  /** Rendimiento neto del año que se declara. */
  net: number;
};

// Las órdenes de 2024, 2025 y 2026 traen los mismos importes para las actividades de este fichero.
const DATASETS: Record<TaxYear, ModulosDataset> = {
  2024: modulos20242026,
  2025: modulos20242026,
  2026: modulos20242026,
};

export function daysInYear(year: TaxYear) {
  return new Date(year, 1, 29).getMonth() === 1 ? 366 : 365;
}

function activeShare(daysActive: number | undefined, year: TaxYear) {
  const total = daysInYear(year);
  if (daysActive === undefined || !Number.isFinite(daysActive)) return 1;
  return Math.max(0, Math.min(total, Math.floor(daysActive))) / total;
}

function safeNumber(value: number | undefined) {
  if (!Number.isFinite(value ?? 0)) return 0;
  return Math.max(0, value ?? 0);
}

function cutToCents(value: number) {
  return Math.floor(value * 100 + 1e-6) / 100;
}

export function getModulosDataset(year: TaxYear): ModulosDataset {
  return DATASETS[year];
}

function assistedNet(input: ModulosAssistedInput, share: number, opened = 1): number {
  const { activity } = input;

  // Fase 1: unidades, cortadas a dos decimales como en los ejemplos de la AEAT, por el importe de cada módulo.
  const previous = activity.modules.reduce((total, module) => {
    const units = safeNumber(input.moduleValues[module.key]) / (module.unitSize ?? 1);
    return total + cutToCents(module.actualConsumption ? units / opened : units * share) * module.annualYieldPerUnit;
  }, 0);

  // Fase 2: incentivos al empleo y amortizaciones, antes de los índices.
  const reduced = previous - safeNumber(input.minorations) - safeNumber(input.amortizations);
  if (reduced <= 0) return reduced;

  // Fase 3: índices correctores.
  const multipliers = new Map(
    (activity.indices ?? []).map((index) => {
      const chosen = index.options.find((option) => option.value === input.indexValues?.[index.key]);
      return [index.key, (chosen ?? index.options[0])?.multiplier ?? 1];
    }),
  );
  let result = [...multipliers.values()].reduce((total, multiplier) => total * multiplier, reduced);
  const { excess } = activity;
  if (excess && (multipliers.get(excess.unlessIndex) ?? 1) === 1) {
    result += Math.max(0, result - excess.over) * (excess.multiplier - 1);
  }

  // Fase 4: reducción general del ejercicio.
  return result * (1 - getRules(input.year).modulos.generalReduction);
}

export function calculateModulosAssisted(input: ModulosAssistedInput): ModulosResult {
  const share = activeShare(input.daysActive, input.year);
  return { annual: assistedNet(input, 1, share || 1), share, net: assistedNet(input, share) };
}

export function calculateModulosSimple(input: ModulosSimpleInput): ModulosResult {
  const { generalReduction, installmentReductions } = getRules(input.year).modulos;
  const beforeReduction = safeNumber(input.netAnnual) / (1 - installmentReductions[(input.quarter ?? 4) - 1]);
  const annual = beforeReduction * (1 - generalReduction);
  const share = input.isProrated ? 1 : activeShare(input.daysActive, input.year);
  return { annual, share, net: annual * share };
}

export function estimateWithholding1Percent(base: number): number {
  return safeNumber(base) * 0.01;
}

/** Suma de los cuatro pagos del modelo 131: el 2, el 3 o el 4 % del rendimiento anual en cada trimestre, menos las retenciones. */
export function estimateModelo131Payments(
  result: Pick<ModulosResult, "annual" | "share">,
  employees: number,
  year: TaxYear,
  withheld = 0,
): number {
  const { generalReduction, installmentReductions } = getRules(year).modulos;
  const rate = employees <= 0 ? 0.02 : employees <= 1 ? 0.03 : 0.04;
  const annual = safeNumber(result.annual);
  const beforeReduction = annual / (1 - generalReduction);
  // Art. 110.3.c) del Reglamento: rebaja por trimestre según lo ganado el año anterior. Se supone el mismo negocio, con la reducción de los tres primeros trimestres.
  const lastYear = beforeReduction * (1 - installmentReductions[0]);
  const rebate = lastYear <= 9000 ? 100 : lastYear <= 10000 ? 75 : lastYear <= 11000 ? 50 : lastYear <= 12000 ? 25 : 0;
  const payments = installmentReductions.reduce((total, reduction) => total + Math.max(0, beforeReduction * (1 - reduction) * rate - rebate), 0);
  return Math.max(0, payments * result.share - safeNumber(withheld));
}
