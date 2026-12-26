import rules2024 from "../../../tax-rules/2024.json";
import rules2025 from "../../../tax-rules/2025.json";
import rules2026 from "../../../tax-rules/2026.json";

export type TaxYear = 2024 | 2025 | 2026;

export type Bracket = {
  upto: number | null;
  rate: number;
};

export type ScaleBreakdownItem = {
  from: number;
  to: number | null;
  rate: number;
  base: number;
  tax: number;
};

export type ScaleResult = {
  total: number;
  breakdown: ScaleBreakdownItem[];
};

export type TaxRules = {
  year: TaxYear;
  generalScaleState: Bracket[];
  /** La del artículo 65, para quien no reside en ninguna comunidad. Se usa mientras no estén las de cada una. */
  generalScaleRegional: Bracket[];
  savingsScale: Bracket[];
  workReduction: {
    maxNet: number;
    maxOtherIncome: number;
    tramo1Max: number;
    tramo2Max: number;
    tramo3Max: number;
    tramo1Amount: number;
    tramo2Base: number;
    tramo2Rate: number;
    tramo3Base: number;
    tramo3Rate: number;
    tramo3StartAmount: number;
  };
  autonomo: {
    difficultJustificationRate: number;
    difficultJustificationMax: number;
  };
  lowIncomeReduction: {
    maxIncome: number;
    fullUpTo: number;
    amount: number;
    rate: number;
    maxWithWorkReduction: number;
  };
  modulos: {
    generalReduction: number;
    /** Reducción que lleva el rendimiento en cada uno de los cuatro pagos trimestrales. */
    installmentReductions: number[];
    maxIncome: number;
    maxBusinessIncome: number;
  };
  jointReduction: {
    marriage: number;
    singleParent: number;
  };
  personalMinimum: {
    base: number;
    over65: number;
    over75Extra: number;
  };
  descendantsMinimum: {
    first: number;
    second: number;
    third: number;
    fourth: number;
    under3Extra: number;
  };
  workDeduction: {
    fullUpTo: number;
    upTo: number;
    max: number;
    slope: number;
    maxOtherIncome: number;
  } | null;
  generalWorkExpense: number;
  mealLimits: {
    spainNoOvernight: number;
    spainOvernight: number;
    abroadNoOvernight: number;
    abroadOvernight: number;
  };
};

export type WorkInput = {
  gross: number;
  withhold: number;
  ss: number;
  /** Sindicato, colegio obligatorio y defensa jurídica. Los 2.000 € generales se suman solos. */
  otherExpenses?: number;
};

export type AutonomoInput = {
  income: number;
  expenses: number;
  withhold: number;
  modelo130: number;
  reta: number;
  mode?: "directa" | "modulos";
  netOverride?: number;
};

export type PersonalInput = {
  age: number;
  /** Solo cuenta en la declaración conjunta de un matrimonio. */
  spouseAge?: number;
  dependents: number;
  dependentsUnder3: number;
  /** El otro progenitor también tiene derecho al mínimo: cada uno aplica la mitad. No cuenta en la de un matrimonio. */
  dependentsShared?: boolean;
  jointType: "individual" | "marriage" | "singleParent";
  /** Alquileres, imputaciones o ganancias que no se han puesto en otro campo. Solo sirve para los límites. */
  otherIncome: number;
};

export type TaxInput = {
  year: TaxYear;
  work?: WorkInput | null;
  autonomo?: AutonomoInput | null;
  savingsIncome: number;
  savingsWithhold?: number;
  personal: PersonalInput;
  /** Escala de la comunidad, solo la parte autonómica. */
  regionalScale?: Bracket[];
};

export type TaxResult = {
  baseGeneral: number;
  baseSavings: number;
  baseGeneralAfterJoint: number;
  baseSavingsAfterJoint: number;
  workNet: number;
  workReduction: number;
  workTaxable: number;
  autonomoNet: number;
  autonomoNetBefore: number;
  difficultJustification: number;
  lowIncomeReduction: number;
  jointReductionApplied: number;
  personalMinimum: number;
  minimumQuotaGeneral: number;
  minimumQuotaSavings: number;
  quotaGeneral: number;
  quotaSavings: number;
  cuotaIntegra: number;
  workDeduction: number;
  cuotaLiquida: number;
  totalWithheld: number;
  cuotaDiferencial: number;
  generalScale: ScaleResult;
  savingsScale: ScaleResult;
  warnings: string[];
};

const RULES: Record<TaxYear, TaxRules> = {
  2024: rules2024 as TaxRules,
  2025: rules2025 as TaxRules,
  2026: rules2026 as TaxRules,
};

export const TAX_YEARS: TaxYear[] = [2026, 2025, 2024];

export function getRules(year: TaxYear): TaxRules {
  return RULES[year];
}

/** Suma dos escalas en una, aunque no corten en los mismos importes. */
export function addScales(a: Bracket[], b: Bracket[]): Bracket[] {
  const limit = ({ upto }: Bracket) => upto ?? Number.POSITIVE_INFINITY;
  const rateUpTo = (scale: Bracket[], top: number) => scale.find((bracket) => limit(bracket) >= top)?.rate ?? 0;
  const limits = [...new Set([...a, ...b].map(limit))].sort((x, y) => x - y);
  return limits.map((top) => ({ upto: Number.isFinite(top) ? top : null, rate: rateUpTo(a, top) + rateUpTo(b, top) }));
}

export function applyProgressiveScale(base: number, brackets: Bracket[]): ScaleResult {
  const safeBase = Math.max(0, base);
  let lastLimit = 0;
  let total = 0;
  const breakdown: ScaleBreakdownItem[] = [];

  for (const bracket of brackets) {
    const limit = bracket.upto ?? Number.POSITIVE_INFINITY;
    if (safeBase <= lastLimit) break;
    const taxable = Math.max(0, Math.min(safeBase, limit) - lastLimit);
    const tax = taxable * bracket.rate;
    total += tax;
    breakdown.push({
      from: lastLimit,
      to: bracket.upto,
      rate: bracket.rate,
      base: taxable,
      tax,
    });
    lastLimit = limit;
  }

  return { total, breakdown };
}

/**
 * Reducción del artículo 20. `net` es el salario menos cotizaciones, sindicato, colegio y defensa jurídica,
 * antes de restar los 2.000 € generales.
 */
export function calculateWorkReduction(net: number, otherIncome: number, rules: TaxRules): number {
  const reduction = rules.workReduction;
  if (net <= 0) return 0;
  if (net >= reduction.maxNet) return 0;
  if (otherIncome > reduction.maxOtherIncome) return 0;

  if (net <= reduction.tramo1Max) {
    return reduction.tramo1Amount;
  }
  if (net <= reduction.tramo2Max) {
    return Math.max(0, reduction.tramo1Amount - reduction.tramo2Rate * (net - reduction.tramo2Base));
  }
  if (net <= reduction.tramo3Max) {
    return Math.max(0, reduction.tramo3StartAmount - reduction.tramo3Rate * (net - reduction.tramo3Base));
  }
  return 0;
}

/**
 * Reducción del artículo 32.2.3.º, para quien tiene una actividad y menos de 12.000 € de rentas en total.
 * Junto con la del trabajo no puede pasar de 3.700 €.
 */
export function calculateLowIncomeReduction(
  activityNet: number,
  totalIncome: number,
  workReduction: number,
  rules: TaxRules,
): number {
  const reduction = rules.lowIncomeReduction;
  if (activityNet <= 0 || totalIncome >= reduction.maxIncome) return 0;
  const amount = reduction.amount - reduction.rate * Math.max(0, totalIncome - reduction.fullUpTo);
  const room = Math.max(0, reduction.maxWithWorkReduction - workReduction);
  return Math.max(0, Math.min(amount, room, activityNet));
}

/** Deducción por obtención de rendimientos del trabajo (disposición adicional 61.ª), sin el tope de la cuota. */
export function calculateWorkDeduction(gross: number, otherIncome: number, rules: TaxRules): number {
  const deduction = rules.workDeduction;
  if (!deduction || gross <= 0 || gross >= deduction.upTo) return 0;
  if (otherIncome > deduction.maxOtherIncome) return 0;
  return Math.max(0, deduction.max - deduction.slope * Math.max(0, gross - deduction.fullUpTo));
}

export function calculatePersonalMinimum(personal: PersonalInput, rules: TaxRules): number {
  const { base, over65, over75Extra } = rules.personalMinimum;
  const ageExtra = (age: number) => (age >= 65 ? over65 : 0) + (age >= 75 ? over75Extra : 0);

  let minimum = base + ageExtra(personal.age);
  if (personal.jointType === "marriage") minimum += ageExtra(personal.spouseAge ?? 0);

  const d = rules.descendantsMinimum;
  const count = Math.max(0, Math.floor(personal.dependents));
  let descendants = 0;
  for (let position = 1; position <= count; position += 1) {
    descendants += position === 1 ? d.first : position === 2 ? d.second : position === 3 ? d.third : d.fourth;
  }
  descendants += Math.max(0, Math.min(count, Math.floor(personal.dependentsUnder3))) * d.under3Extra;

  const shared = Boolean(personal.dependentsShared) && personal.jointType !== "marriage";
  return minimum + (shared ? descendants / 2 : descendants);
}

export function calculateTax(input: TaxInput): TaxResult {
  const rules = getRules(input.year);
  const generalScaleBrackets = addScales(rules.generalScaleState, input.regionalScale ?? rules.generalScaleRegional);
  const warnings: string[] = [];
  if (!input.regionalScale) {
    warnings.push("La parte autonómica es aproximada: usa la misma escala para todas las comunidades, elijas la que elijas.");
  }

  const baseSavings = Math.max(0, input.savingsIncome);

  const auto = input.autonomo ?? null;
  const autoMode = auto?.mode ?? "directa";
  const hasOverride = autoMode === "modulos" && Number.isFinite(auto?.netOverride ?? Number.NaN);
  const autonomoNetBefore = hasOverride
    ? (auto?.netOverride ?? 0)
    : (auto?.income ?? 0) - (auto?.expenses ?? 0) - (auto?.reta ?? 0);
  const difficultJustification = hasOverride
    ? 0
    : Math.min(
        rules.autonomo.difficultJustificationMax,
        Math.max(0, autonomoNetBefore) * rules.autonomo.difficultJustificationRate,
      );
  const activityNet = autonomoNetBefore - difficultJustification;

  // Rentas distintas del trabajo, en neto y sin reducciones: deciden si hay reducción y deducción por trabajo.
  // Al céntimo, para que 6.500,00 € justos no salgan como 6.500,000000000001.
  const nonWorkIncome = Math.round((activityNet + baseSavings + input.personal.otherIncome) * 100) / 100;

  const work = input.work ?? null;
  const workGross = work?.gross ?? 0;
  const workNetBeforeGeneral = workGross - (work?.ss ?? 0) - (work?.otherExpenses ?? 0);
  const generalWorkExpense = Math.min(rules.generalWorkExpense, Math.max(0, workNetBeforeGeneral));
  const workNet = workNetBeforeGeneral - generalWorkExpense;
  const workReduction = Math.min(
    Math.max(0, workNet),
    calculateWorkReduction(workNetBeforeGeneral, nonWorkIncome, rules),
  );
  const workTaxable = workNet - workReduction;

  const lowIncomeReduction = calculateLowIncomeReduction(activityNet, workNet + nonWorkIncome, workReduction, rules);
  const autonomoNet = activityNet - lowIncomeReduction;

  const generalBalance = workTaxable + autonomoNet;
  const baseGeneral = Math.max(0, generalBalance);
  if (generalBalance < 0) {
    warnings.push("Las pérdidas de este año no reducen el ahorro: se guardan para compensarlas en los cuatro años siguientes.");
  }

  const jointReduction =
    input.personal.jointType === "marriage"
      ? rules.jointReduction.marriage
      : input.personal.jointType === "singleParent"
        ? rules.jointReduction.singleParent
        : 0;

  const baseGeneralAfterJoint = Math.max(0, baseGeneral - jointReduction);
  const remainingJoint = Math.max(0, jointReduction - baseGeneral);
  const baseSavingsAfterJoint = Math.max(0, baseSavings - remainingJoint);

  // El mínimo se resta primero en la base general; lo que no cabe pasa a la del ahorro.
  const personalMinimum = calculatePersonalMinimum(input.personal, rules);
  const minimumInGeneral = Math.min(baseGeneralAfterJoint, personalMinimum);
  const minimumInSavings = Math.min(baseSavingsAfterJoint, personalMinimum - minimumInGeneral);

  const generalScale = applyProgressiveScale(baseGeneralAfterJoint, generalScaleBrackets);
  const minimumQuotaGeneral = applyProgressiveScale(minimumInGeneral, generalScaleBrackets).total;
  const quotaGeneral = Math.max(0, generalScale.total - minimumQuotaGeneral);

  const savingsScale = applyProgressiveScale(baseSavingsAfterJoint, rules.savingsScale);
  const minimumQuotaSavings = applyProgressiveScale(minimumInSavings, rules.savingsScale).total;
  const quotaSavings = Math.max(0, savingsScale.total - minimumQuotaSavings);

  const cuotaIntegra = quotaGeneral + quotaSavings;

  // La deducción no puede pasar de la parte de la cuota general que corresponde al trabajo.
  const workBeforeGeneral = Math.max(0, workNetBeforeGeneral);
  const workShare = workBeforeGeneral > 0 ? workBeforeGeneral / (workBeforeGeneral + Math.max(0, activityNet)) : 0;
  const workDeduction = Math.min(calculateWorkDeduction(workGross, nonWorkIncome, rules), quotaGeneral * workShare);

  if (workDeduction > 0) {
    warnings.push("El resultado ya resta la deducción por trabajo (la cifra de «Deducciones»), que es solo para salarios. Si has puesto una pensión o el paro y ningún sueldo, no te corresponde: el resultado empeora en esa cantidad. Con las dos cosas, la cifra puede ser otra.");
  }

  const cuotaLiquida = Math.max(0, cuotaIntegra - workDeduction);
  const totalWithheld =
    (work?.withhold ?? 0) + (auto?.withhold ?? 0) + (auto?.modelo130 ?? 0) + (input.savingsWithhold ?? 0);
  const cuotaDiferencial = cuotaLiquida - totalWithheld;

  return {
    baseGeneral,
    baseSavings,
    baseGeneralAfterJoint,
    baseSavingsAfterJoint,
    workNet,
    workReduction,
    workTaxable,
    autonomoNet,
    autonomoNetBefore,
    difficultJustification,
    lowIncomeReduction,
    jointReductionApplied: baseGeneral + baseSavings - baseGeneralAfterJoint - baseSavingsAfterJoint,
    personalMinimum,
    minimumQuotaGeneral,
    minimumQuotaSavings,
    quotaGeneral,
    quotaSavings,
    cuotaIntegra,
    workDeduction,
    cuotaLiquida,
    totalWithheld,
    cuotaDiferencial,
    generalScale,
    savingsScale,
    warnings,
  };
}
