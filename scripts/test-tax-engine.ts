import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  addScales,
  applyProgressiveScale,
  calculateTax,
  calculateWorkDeduction,
  calculateWorkReduction,
  getRules,
  TAX_YEARS,
  type TaxInput,
  type TaxYear,
} from "../src/lib/tax-engine";
import {
  calculateModulosAssisted,
  calculateModulosSimple,
  estimateModelo131Payments,
  estimateWithholding1Percent,
  getModulosDataset,
  type ModulosActivity,
} from "../src/lib/tax-engine/modulos";
import { echoNumber, parseNumber } from "../src/lib/numbers";

// Los casos marcados «manual» son ejemplos resueltos del manual práctico de Renta de la AEAT.
// Los demás salen de aplicar a mano el artículo que se cita (Ley 35/2006 del IRPF y su Reglamento).

function close(actual: number, expected: number, label: string, tolerance = 0.011) {
  assert.ok(Math.abs(actual - expected) <= tolerance, `${label}: se esperaba ${expected} y sale ${actual}`);
}

type Case = Partial<Omit<TaxInput, "personal">> & { year: TaxYear; personal?: Partial<TaxInput["personal"]> };

function tax({ personal, ...rest }: Case) {
  return calculateTax({
    savingsIncome: 0,
    work: null,
    autonomo: null,
    ...rest,
    personal: { age: 30, dependents: 0, dependentsUnder3: 0, jointType: "individual", otherIncome: 0, ...personal },
  });
}

const salary = (gross: number, ss = 0, withhold = 0) => ({ gross, ss, withhold });
const activity = (income: number, expenses: number, reta = 0) => ({ income, expenses, reta, withhold: 0, modelo130: 0 });
const modulos = (netOverride: number) => ({ ...activity(0, 0), mode: "modulos" as const, netOverride });

// ── Escalas y cuota ──────────────────────────────────────────

// La escala general es la misma los tres años: arts. 63 y 65. Juntas dan 19, 24, 30, 37, 45 y 47 %.
for (const year of TAX_YEARS) {
  const { generalScaleState, generalScaleRegional } = getRules(year);
  const scale = addScales(generalScaleState, generalScaleRegional);
  assert.deepEqual(scale.map(({ rate }) => Math.round(rate * 100)), [19, 24, 30, 37, 45, 47]);
  close(applyProgressiveScale(24000, scale).total, 5365.5, `Escala general ${year}`);
  close(applyProgressiveScale(400000, scale).total, 172901.5, `Escala general ${year}, último tramo`);
}
// Lo que docs/irpf-calculator.md da por igual los tres años: una errata en un solo fichero no pasa.
for (const key of ["generalScaleState", "generalScaleRegional", "workReduction", "lowIncomeReduction", "jointReduction", "personalMinimum", "descendantsMinimum", "generalWorkExpense", "mealLimits"] as const) {
  for (const year of TAX_YEARS) assert.deepEqual(getRules(year)[key], getRules(2025)[key], `${key} de ${year}`);
}
assert.deepEqual(getRules(2026).savingsScale, getRules(2025).savingsScale, "Escala del ahorro de 2026");
assert.deepEqual(getRules(2024).autonomo, getRules(2025).autonomo, "Difícil justificación de 2024");
assert.deepEqual(TAX_YEARS.map((year) => getRules(year).modulos).flatMap(({ maxIncome, maxBusinessIncome }) => [maxIncome, maxBusinessIncome]), [250000, 125000, 250000, 125000, 250000, 125000], "Límites de módulos");
assert.deepEqual(
  addScales([{ upto: 100, rate: 0.1 }, { upto: null, rate: 0.2 }], [{ upto: 50, rate: 0.01 }, { upto: null, rate: 0.02 }]).map(({ upto, rate }) => [upto, Math.round(rate * 100)]),
  [[50, 11], [100, 12], [null, 22]],
  "Dos escalas que no cortan en el mismo sitio",
);

// Manual 2025, de la base a la cuota. La parte estatal es la oficial; la autonómica de Ceuta es igual que la estatal.
for (const [label, base, savings, quota] of [
  ["capítulo 15, Aragón (2.406,50 € estatales)", 23900, 2800, 4813],
  ["capítulo 18, Málaga (4.435,50 € estatales)", 31200, 12000, 8871],
  ["capítulo 16, Ceuta (5.778 € estatales)", 34200, 20500, 11556],
  ["capítulo 15, el mínimo pasa al ahorro (13.991 € estatales)", 1350, 130000, 27982],
] as [string, number, number, number][]) {
  close(tax({ year: 2025, autonomo: modulos(base), savingsIncome: savings }).cuotaIntegra, quota, `Manual 2025, ${label}`);
}

// ── Trabajo ──────────────────────────────────────────────────

// Art. 20: la reducción mira el neto antes de restar los 2.000 € generales.
{
  const result = tax({ year: 2025, work: salary(17240, 3600), personal: { otherIncome: 5500 } });
  close(result.workReduction, 7302, "Manual 2025, capítulo 3: reducción por trabajo");
  close(result.workNet, 11640, "Capítulo 3: neto con los 2.000 € restados");
}
{
  // Manual 2025, capítulo 18, ejemplo 1: la cuota sube a 187,19 € con la escala de Madrid (70,15 €).
  const result = tax({ year: 2025, work: salary(16500, 1200) });
  close(result.workTaxable, 6782, "Manual 2025, capítulo 18, ejemplo 1: neto reducido");
  close(result.cuotaIntegra / 2, 117.04, "Capítulo 18, ejemplo 1: parte estatal");
  close(result.cuotaLiquida, 0, "Capítulo 18, ejemplo 1: la deducción deja la cuota a cero");
}
for (const [net, reduction] of [[14852, 7302], [16000, 5293], [17673.52, 2364.34], [18500, 1422.15], [19747.5, 0]]) {
  close(calculateWorkReduction(net, 0, getRules(2026)), reduction, `Art. 20 con ${net} €`);
}
close(calculateWorkReduction(12000, 6500, getRules(2026)), 7302, "Art. 20 con 6.500 € de otras rentas");
close(calculateWorkReduction(12000, 6500.01, getRules(2026)), 0, "Art. 20 con más de 6.500 € de otras rentas");

// Cuentan como otras rentas la actividad y el ahorro, no solo lo que se escribe a mano.
close(tax({ year: 2025, work: salary(18000, 1170), savingsIncome: 8000 }).workReduction, 0, "Otras rentas: el ahorro cuenta");
close(tax({ year: 2025, work: salary(18000, 1170), autonomo: activity(12000, 2000, 960) }).workReduction, 0, "Otras rentas: la actividad cuenta");
close(tax({ year: 2025, work: salary(18000, 1170), personal: { otherIncome: 8000 } }).workReduction, 0, "Otras rentas: lo escrito a mano cuenta");
// 6.500,00 € justos: 3.263,82 de la actividad, 1.603,79 del ahorro y 1.632,39 escritos a mano.
close(tax({ year: 2025, work: salary(15000, 975), autonomo: activity(9357.54, 3007.94, 2914), savingsIncome: 1603.79, personal: { otherIncome: 1632.39 } }).cuotaLiquida, 427.72, "Otras rentas: 6.500 € justos");

// Sueldo alto: sin reducción ni deducción. 55.000 € de base y 5.550 € de mínimo.
close(tax({ year: 2024, work: salary(60000, 3000, 12000) }).cuotaDiferencial, 2997, "Sueldo de 60.000 €");
// Sueldo de 20.000 € con 1.500 € de cotizaciones: neto reducido de 15.077,85 €.
close(tax({ year: 2024, work: salary(20000, 1500, 2000) }).cuotaDiferencial, -58.32, "Sueldo de 20.000 €");
// Los gastos de sindicato, colegio y defensa jurídica se suman a los 2.000 €.
close(tax({ year: 2025, work: { ...salary(40000, 2600), otherExpenses: 400 } }).workNet, 35000, "Gastos del trabajo");
close(tax({ year: 2025, work: salary(1500, 100) }).workNet, 0, "Los 2.000 € no dejan el trabajo en negativo");

// Disposición adicional 61.ª: deducción por rendimientos del trabajo.
close(calculateWorkDeduction(17500, 3800, getRules(2025)), 155.2, "Manual 2025, capítulo 18, ejemplo 3");
for (const [year, gross, deduction] of [
  [2024, 16576, 0], [2025, 16576, 340], [2025, 18276, 0], [2026, 17094, 590.89], [2026, 18000, 409.69], [2026, 20048.45, 0],
] as [TaxYear, number, number][]) {
  close(calculateWorkDeduction(gross, 0, getRules(year)), deduction, `Deducción de ${year} con ${gross} €`);
}
close(calculateWorkDeduction(17094, 6500.01, getRules(2026)), 0, "Deducción con más de 6.500 € de otras rentas");
// Tope: la parte de la cuota general que toca al trabajo. La del ahorro (570 €) y la de la actividad se pagan enteras.
close(tax({ year: 2025, work: salary(16500, 1200), savingsIncome: 3000 }).cuotaLiquida, 570, "La deducción no baja la cuota del ahorro");
{
  // Neto de 13.090 € del trabajo y 2.700 € de la actividad: 6.488 € de base y 178,22 € de cuota.
  const result = tax({ year: 2026, work: salary(14000, 910), autonomo: activity(5000, 2000) });
  close(result.cuotaIntegra, 178.22, "Sueldo y actividad: cuota");
  close(result.workDeduction, 147.75, "Sueldo y actividad: tope de la deducción");
}

// ── Actividad en estimación directa ──────────────────────────

close(tax({ year: 2025, autonomo: activity(138400, 75000, 3300) }).autonomoNet, 58100, "Manual 2025, capítulo 7: médico radiólogo");
close(tax({ year: 2026, autonomo: activity(138400, 75000, 3300) }).autonomoNet, 57100, "El mismo médico en 2026: 10 % y 3.000 € de tope");
close(tax({ year: 2026, autonomo: activity(30000, 8000, 3600) }).difficultJustification, 1840, "Difícil justificación en 2026");
close(tax({ year: 2025, autonomo: activity(30000, 8000, 3600) }).difficultJustification, 920, "Difícil justificación en 2025");
// Cuota de 4.635 €, con 2.000 € de retenciones en facturas y 3.000 € del modelo 130.
close(tax({ year: 2024, autonomo: { ...activity(40000, 10000, 3600), withhold: 2000, modelo130: 3000 } }).cuotaDiferencial, -365, "Autónomo: retenciones y modelo 130");
close(tax({ year: 2025, work: salary(52000), autonomo: activity(10000, 15000) }).baseGeneral, 45000, "Manual 2025, capítulo 12, sin los 300 € de renta imputada: la pérdida resta del salario");

// Art. 32.2.3.º: rentas de menos de 12.000 €. También en módulos.
{
  const result = tax({ year: 2024, autonomo: modulos(10776.78) });
  close(result.lowIncomeReduction, 495.4, "Manual 2024, capítulo 9: agricultor, reducción");
  close(result.autonomoNet, 10281.38, "Manual 2024, capítulo 9: agricultor, resultado");
}
close(tax({ year: 2024, autonomo: modulos(5365.94) }).lowIncomeReduction, 1620, "Menos de 8.000 €: reducción entera");
close(tax({ year: 2025, autonomo: modulos(1000) }).autonomoNet, 0, "La reducción no pasa del rendimiento");
close(tax({ year: 2025, autonomo: modulos(12000) }).lowIncomeReduction, 0, "Con 12.000 € ya no hay reducción");
close(tax({ year: 2025, work: salary(5000, 325), autonomo: modulos(5000) }).lowIncomeReduction, 1025, "Con la del trabajo, 3.700 € como mucho");
close(tax({ year: 2025, work: salary(3000), autonomo: modulos(9000) }).lowIncomeReduction, 810, "Cuenta también el trabajo: 10.000 € en total");

// ── Mínimo personal y familiar, ahorro y conjunta ────────────

// Arts. 56.2, 63 y 66: lo que no cabe en la base general pasa a la del ahorro, con su escala.
close(tax({ year: 2025, savingsIncome: 10000 }).cuotaIntegra, 925.5, "Solo ahorro: 1.980 € menos el 19 % de 5.550 €");
close(tax({ year: 2025, savingsIncome: 5000 }).cuotaIntegra, 0, "Ahorro por debajo del mínimo");
close(tax({ year: 2024, savingsIncome: 400000 }).savingsScale.total, 99880, "Escala del ahorro de 2024");
close(tax({ year: 2025, savingsIncome: 400000 }).savingsScale.total, 101880, "Escala del ahorro de 2025");

for (const [label, personal, minimum] of [
  ["65 años", { age: 65 }, 6700], ["75 años", { age: 75 }, 8100],
  ["cinco hijos y uno menor de 3", { dependents: 5, dependentsUnder3: 1 }, 26450],
  ["dos hijos a medias", { dependents: 2, dependentsShared: true }, 8100],
  ["dos hijos a medias, uno menor de 3", { dependents: 2, dependentsUnder3: 1, dependentsShared: true }, 9500],
  ["cónyuge de 76 años en individual", { age: 70, spouseAge: 76 }, 6700],
  ["matrimonio de 70 y 76 años", { age: 70, spouseAge: 76, jointType: "marriage" }, 9250],
  ["dos hijos en conjunta", { dependents: 2, dependentsShared: true, jointType: "marriage" }, 10650],
  ["monoparental con custodia compartida", { dependents: 1, dependentsShared: true, jointType: "singleParent" }, 6750],
] as [string, Case["personal"], number][]) {
  close(tax({ year: 2025, savingsIncome: 1, personal }).personalMinimum, minimum, `Mínimo: ${label}`);
}

// Monoparental: 29.000 € de sueldo y un hijo.
close(tax({ year: 2025, work: salary(29000, 2000), personal: { jointType: "singleParent", dependents: 1 } }).cuotaIntegra, 3510, "Monoparental");
// Hijos de 8 y 1 año, en conjunta: el mínimo de 13.450 € pasa del primer tramo.
close(
  tax({ year: 2025, work: salary(40000, 2600), personal: { jointType: "marriage", dependents: 2, dependentsUnder3: 1 } }).cuotaIntegra,
  5160,
  "Mínimo por encima del primer tramo",
);
// Pensiones de 20.000 y 12.000 € de un matrimonio de 65 y 75 años.
close(tax({ year: 2025, work: salary(32000), personal: { age: 65, spouseAge: 75, jointType: "marriage" } }).cuotaIntegra, 4388, "Matrimonio mayor");
// Una pérdida no reduce el ahorro, que sí aprovecha todo el mínimo.
close(tax({ year: 2025, savingsIncome: 20000, autonomo: activity(5000, 10000) }).cuotaIntegra, 3025.5, "Pérdida y ahorro");

// Art. 84: la reducción por conjunta va antes a la base general y el resto a la del ahorro.
{
  const result = tax({ year: 2025, autonomo: modulos(14000), savingsIncome: 3000, personal: { jointType: "marriage" } });
  close(result.baseGeneralAfterJoint, 10600, "Conjunta: base general");
  const onlySavings = tax({ year: 2025, savingsIncome: 9000, personal: { jointType: "marriage" } });
  close(onlySavings.baseSavingsAfterJoint, 5600, "Conjunta: lo que sobra va al ahorro");
  close(onlySavings.cuotaIntegra, 9.5, "Conjunta: 5.600 € de ahorro menos 5.550 € de mínimo");
}
close(tax({ year: 2025, work: salary(30000, 1950), savingsIncome: 1000, savingsWithhold: 190 }).totalWithheld, 190, "Retenciones del ahorro");

// ── Módulos ──────────────────────────────────────────────────

// Manual 2025, capítulo 8: bar con personal contratado, incentivos, amortización y exceso.
{
  const units = { asalariado: 3.66, titular: 1, potencia: 35, mesas: 8, barra: 10, maquina: 1 };
  const bar: ModulosActivity = {
    iae: "673.1",
    name: "Bar",
    modules: [
      ["asalariado", 4056.3], ["titular", 15538.66], ["potencia", 321.23], ["mesas", 233.04], ["barra", 371.62], ["maquina", 2903.66],
    ].map(([key, annualYieldPerUnit]) => ({ key: String(key), label: String(key), unit: "u", annualYieldPerUnit: Number(annualYieldPerUnit) })),
    excess: { over: 30586.03, multiplier: 1.3, unlessIndex: "pequena_dimension" },
  };
  const result = calculateModulosAssisted({ year: 2025, activity: bar, moduleValues: units, minorations: 2693.38, amortizations: 6050 });
  close(result.net - 1200, 41173.16, "Manual 2025, capítulo 8: bar");
}

const kiosk = getModulosDataset(2026).activities[0];
const kioskNet = (year: TaxYear, employees: number, kwh: number, area: number, indexes: Record<string, string>, minorations = 0, amortizations = 0, daysActive?: number) =>
  calculateModulosAssisted({
    year,
    activity: kiosk,
    moduleValues: { personal_asalariado: employees, personal_no_asalariado: 1, energia: kwh, superficie: area },
    indexValues: indexes,
    minorations,
    amortizations,
    daysActive,
  });
const alone = { ubicacion_quiosco: "resto", pequena_dimension: "sin-mas" };
const withOne = { ubicacion_quiosco: "madrid-barcelona", pequena_dimension: "con" };

// Orden HAC/1425/2025, epígrafe 659.4: (17.220,39 + 30 × 403,11 + 6 × 844,02 − 1.000) × 0,80 × 0,80, menos la reducción del año.
close(kioskNet(2025, 0, 3000, 6, alone, 0, 1000).net, 20293.71, "Quiosco en 2025: 5 %");
close(kioskNet(2026, 0, 3000, 6, alone, 0, 1000).net, 19225.62, "Quiosco en 2026: 10 %");
close(kioskNet(2026, 1, 4000, 8, withOne, 347.68, 1500).net, 33798.14, "Quiosco con una persona contratada");
close(kioskNet(2025, 0, 6000, 12, { ubicacion_quiosco: "madrid-barcelona" }).net, 55420.85, "Sin pequeña dimensión se aplica el índice de exceso");
assert.deepEqual(kiosk.indices?.map(({ options }) => options.map(({ multiplier }) => multiplier)), [[1, 0.95, 0.8], [1, 0.7, 0.75, 0.8, 0.9]], "Índices del quiosco");
// Media campaña: las personas y la superficie van por días y la electricidad, por lo consumido.
close(kioskNet(2025, 1, 500, 2, { ubicacion_quiosco: "resto" }, 500, 200, 73).net, 4402.38, "73 días de 365: 0,20");
close(kioskNet(2024, 1, 500, 2, { ubicacion_quiosco: "resto" }, 500, 200, 73).net, 4238.66, "73 días de 366: 0,19");

// Art. 110.3 del Reglamento: el 2, el 3 o el 4 % por trimestre, menos las retenciones y una rebaja de 25 a 100 € hasta 12.000 €.
const annual = (value: number) => ({ annual: value, share: 1 });
close(estimateModelo131Payments(annual(10000), 0, 2025), 500, "Modelo 131 sin asalariados");
close(estimateModelo131Payments(annual(10000), 1, 2025), 900, "Modelo 131 con uno");
close(estimateModelo131Payments(annual(10000), 1.5, 2025), 1300, "Modelo 131 con más de uno");
close(estimateModelo131Payments(annual(4900), 0, 2026), 10.33, "Modelo 131 con la rebaja mayor que el pago del cuarto trimestre");
close(estimateModelo131Payments(annual(20000), 0, 2025), 1600, "Modelo 131 sin rebaja");
close(estimateModelo131Payments(annual(20000), 0, 2025, 600), 1000, "Modelo 131 menos las retenciones");
close(estimateModelo131Payments(annual(12000), 0, 2025, 1000), 0, "Modelo 131 con más retenciones que pago");
for (const [value, paid] of [[9000, 320], [11000, 680], [12000, 860], [12001, 960.08]]) {
  close(estimateModelo131Payments(annual(value), 0, 2025), paid, `Modelo 131 con ${value} €`);
}
close(estimateModelo131Payments({ annual: 20000, share: 0.5 }, 0, 2025, 300), 500, "Modelo 131 de medio año, menos las retenciones");
close(estimateModelo131Payments(kioskNet(2025, 0, 1504, 6, alone, 0, 0, 183), 0, 2025), 838.26, "Modelo 131 de un quiosco abierto 183 días");
// En 2026 el 10 % solo entra en el cuarto pago: los otros tres llevan el 5 %.
close(estimateModelo131Payments(kioskNet(2026, 0, 3000, 6, alone, 0, 1000), 0, 2026), 1602.13, "Modelo 131 de 2026");
close(estimateModelo131Payments(calculateModulosSimple({ year: 2026, netAnnual: 12500, quarter: 1 }), 0, 2026), 986.84, "Modelo 131 de 2026: la rebaja mira lo ganado con el 5 %");
close(calculateModulosSimple({ year: 2026, netAnnual: 9500, quarter: 1 }).net, 9000, "Del 131 de los tres primeros trimestres a la renta");
close(calculateModulosSimple({ year: 2026, netAnnual: 9000, quarter: 4 }).net, 9000, "Del cuarto trimestre a la renta");
close(calculateModulosSimple({ year: 2025, netAnnual: 9500 }).net, 9500, "En 2025 los cuatro trimestres son iguales");
close(calculateModulosSimple({ year: 2024, netAnnual: 9500, daysActive: 183 }).net, 4750, "Medio año de 366 días");
close(calculateModulosSimple({ year: 2024, netAnnual: 9500, daysActive: 183, isProrated: true }).net, 9500, "Ya prorrateado");

close(estimateWithholding1Percent(10000), 100, "Retención del 1 %");

// ── Pantalla ─────────────────────────────────────────────────

for (const [typed, read, shown] of [
  ["18000", 18000, "18000"], ["18.000", 18000, "18000"], ["18 000", 18000, "18000"], ["1.234.567", 1234567, "1234567"],
  ["-2000", 0, "0"], ["-2.000,00", 0, "0"], ["\u22122000", 0, "0"], ["18000'50", 18000.5, "18000,5"], ["18.000\u00b450", 18000.5, "18000,5"], ["18.000.", 18000, "18000"],
  ["18.000,50", 18000.5, "18000,5"], ["18000,50", 18000.5, "18000,5"], ["18000.50", 18000.5, "18000,5"],
  ["0,664", 0.664, "0,664"], ["0.664", 0.664, "0,664"], ["3.66", 3.66, "3,66"], ["1.500", 1500, "1500"], ["0", 0, "0"],
  ["18.000.50", 18000.5, "18000,5"], ["\u20132000", 0, "0"], ["", undefined, ""], ["1.2.3", undefined, ""],
] as [string, number | undefined, string][]) {
  assert.equal(parseNumber(typed), read, `«${typed}» se lee ${read}`);
  assert.equal(echoNumber(typed), shown, `«${typed}» se enseña «${shown}»`);
}
assert.equal(echoNumber("182,9", true), "182", "Los campos de días y personas van sin decimales");

function ModulosFields({ activity: current }: { activity: ModulosActivity }) {
  return React.createElement(
    "form",
    null,
    current.modules.map((module) => React.createElement("label", { key: module.key }, module.label)),
  );
}
assert.ok(
  renderToStaticMarkup(React.createElement(ModulosFields, { activity: kiosk })).includes(kiosk.modules[0].label),
  "La pantalla pinta los módulos de la actividad",
);

console.log("tax-engine tests: OK");
