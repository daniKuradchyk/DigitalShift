import { PRICES } from "@/content/prices";
import {
  HOURLY_RATE,
  PM_PCT,
  CONTINGENCY_PCT,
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

// ─── Input types ─────────────────────────────────────────────────────────────

export interface QuickInput {
  projectType: string;       // key of PROJECT_TYPES
  complexity: string;        // key of COMPLEXITY_MULTIPLIERS
  usersScale: string;        // key of USERS_SCALE_MULTIPLIERS
  designLevel: string;       // key of DESIGN_LEVELS
  qaLevel: string;           // key of QA_LEVELS
  infraLevel: string;        // key of INFRA_LEVELS
  integrations: number;      // count of external integrations
  hasDocumentation: boolean; // well-documented APIs?
}

export interface AdvancedInput extends QuickInput {
  modules: Record<string, ModuleLevel>;
  securityOptions: string[];
}

// ─── Output types ─────────────────────────────────────────────────────────────

export interface PhaseBreakdown {
  label: string;
  hours: number;
  pct: number;
}

export interface CostDriver {
  label: string;
  hours: number;
}

export interface CalcResult {
  scenarios: Record<ScenarioKey, { hours: number; price: number }>;
  phases: PhaseBreakdown[];
  /** El servicio de Qubelia al que corresponde: de él sale el plazo de la primera entrega. */
  service: keyof typeof PRICES;
  timeline: { minWeeks: number; maxWeeks: number };
  team: string[];
  approach: string;
  drivers: CostDriver[];
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function integrationHours(count: number, documented: boolean): number {
  if (count === 0) return 0;
  const hoursEach = documented ? 32 : 60;
  return count * hoursEach;
}

function multiplier({ complexity, usersScale, designLevel }: QuickInput): number {
  const cm = COMPLEXITY_MULTIPLIERS[complexity]?.mult ?? 1;
  const um = USERS_SCALE_MULTIPLIERS[usersScale]?.mult ?? 1;
  const dm = DESIGN_LEVELS[designLevel]?.frontendMult ?? 1;
  // Apply complexity and users scale to full base, design only to ~40% (frontend)
  return cm * um * (0.60 + 0.40 * dm);
}

/** Reparte un total entero según los pesos. Redondea el acumulado y no cada parte, para que la suma siempre cuadre. */
function share(total: number, weights: number[]): number[] {
  const sum = weights.reduce((a, b) => a + b, 0);
  let reached = 0;
  let given = 0;
  return weights.map((w) => {
    reached += w;
    const part = Math.round((total * reached) / sum) - given;
    given += part;
    return part;
  });
}

function buildPhases(
  totalHours: number,
  coreHours: number,
  qaHours: number,
  infraHours: number,
  pmHours: number,
  contingencyHours: number,
  designExtraHours: number,
): PhaseBreakdown[] {
  const phases = [
    { label: "Diseño",               hours: coreHours * 0.12 + designExtraHours },
    { label: "Pantallas",            hours: coreHours * 0.41 },
    { label: "Lógica y datos",       hours: coreHours * 0.47 },
    { label: "Pruebas",              hours: qaHours },
    { label: "Infraestructura",      hours: infraHours },
    { label: "Gestión de proyecto",  hours: pmHours },
    { label: "Imprevistos",          hours: contingencyHours },
  ];
  const weights = phases.map((p) => p.hours);
  const hours = share(totalHours, weights);
  const pct = share(100, weights);
  return phases.map(({ label }, i) => ({ label, hours: hours[i], pct: pct[i] }));
}

function calcTimeline(hours: number, service: CalcResult["service"]): { minWeeks: number; maxWeeks: number } {
  // Dos personas a 38 h por semana, y nunca menos de lo que tarda el primer módulo más corto
  const weeks = hours / (2 * 38);
  const minWeeks = Math.max(PRICES[service].weeks[0], Math.floor(weeks * 0.85));
  const maxWeeks = Math.max(minWeeks, Math.ceil(weeks * 1.15));
  return { minWeeks, maxWeeks };
}

function recommendTeam(hours: number, projectType: string): string[] {
  const team = hours < 200 ? ["Programación"] : ["Programación de pantallas", "Programación de servidor"];
  if (hours >= 400) team.unshift("Dirección técnica");
  if (hours >= 700) team.push("Pruebas");
  if (projectType === "app-movil") team.push("Desarrollo móvil");
  if (projectType === "plataforma-ia") team.push("Inteligencia artificial");
  if (projectType === "plataforma-saas" || projectType === "marketplace") team.push("Sistemas");
  return team;
}

function recommendApproach(hours: number, projectType: string): string {
  if (hours < 250) return "Una sola fase, con una demostración cada quince días.";
  if (hours < 500) return "Primero una parte que ya se pueda usar y después el resto, con una demostración cada quince días.";
  if (projectType === "plataforma-saas" || projectType === "marketplace") {
    return "Por módulos: primero la base y los accesos, y después una parte del negocio cada vez.";
  }
  return "Por fases. El alcance de cada una se cierra antes de empezarla.";
}

function buildScenarios(midHours: number): Record<ScenarioKey, { hours: number; price: number }> {
  return (Object.entries(SCENARIOS) as [ScenarioKey, typeof SCENARIOS[ScenarioKey]][]).reduce(
    (acc, [key, s]) => {
      const h = Math.round(midHours * s.mult);
      acc[key] = { hours: h, price: Math.round(h * HOURLY_RATE) };
      return acc;
    },
    {} as Record<ScenarioKey, { hours: number; price: number }>,
  );
}

// ─── Quick calculator ─────────────────────────────────────────────────────────

export function calcQuick(input: QuickInput): CalcResult {
  return calcAdvanced({ ...input, modules: {}, securityOptions: [] });
}

// ─── Advanced calculator ───────────────────────────────────────────────────────

export function calcAdvanced(input: AdvancedInput): CalcResult {
  const pt = PROJECT_TYPES[input.projectType];
  const factor = multiplier(input);

  // Sum module hours
  let moduleHours = 0;
  const moduleDrivers: CostDriver[] = [];

  for (const mod of MODULES) {
    const level = input.modules[mod.id] ?? "none";
    const h = mod.hours[level];
    if (h > 0) {
      moduleHours += h;
      moduleDrivers.push({ label: mod.label, hours: h * factor });
    }
  }

  const intHours = integrationHours(input.integrations, input.hasDocumentation);
  const securityHours = input.securityOptions.reduce((sum, id) => {
    const opt = SECURITY_OPTIONS.find((o) => o.id === id);
    return sum + (opt?.hours ?? 0);
  }, 0);

  const designExtra = DESIGN_LEVELS[input.designLevel]?.extraHours ?? 0;
  const coreRaw = pt.baseHours + moduleHours + intHours + securityHours;
  const coreHours = coreRaw * factor;

  const qaHours = coreHours * (QA_LEVELS[input.qaLevel]?.pct ?? 0.15);
  const infraHours = INFRA_LEVELS[input.infraLevel]?.extraHours ?? 52;
  const pmHours = (coreHours + qaHours + infraHours) * PM_PCT;
  const contingencyHours = (coreHours + qaHours + infraHours + pmHours) * CONTINGENCY_PCT;

  const totalMidHours = Math.round(coreHours + qaHours + infraHours + pmHours + contingencyHours + designExtra);

  const phases = buildPhases(totalMidHours, coreHours, qaHours, infraHours, pmHours, contingencyHours, designExtra);

  // Top 5 drivers
  const drivers: CostDriver[] = [
    { label: pt.label,                    hours: pt.baseHours * factor },
    ...moduleDrivers,
    { label: "Integraciones externas",    hours: intHours * factor },
    { label: "Seguridad",                 hours: securityHours * factor },
    ...phases.slice(3, 6), // pruebas, infraestructura y gestión
  ]
    .map(({ label, hours }) => ({ label, hours: Math.round(hours) }))
    .filter((d) => d.hours > 0)
    .sort((a, b) => b.hours - a.hours)
    .slice(0, 5);

  const service = input.projectType === "api-backend" ? "automatizacion-integraciones" : "software-a-medida";

  return {
    scenarios: buildScenarios(totalMidHours),
    phases,
    service,
    timeline: calcTimeline(totalMidHours, service),
    team: recommendTeam(totalMidHours, input.projectType),
    approach: recommendApproach(totalMidHours, input.projectType),
    drivers,
  };
}

// ─── Starting estimates ───────────────────────────────────────────────────────

/** Los once tipos de proyecto con los valores de partida, del más barato al más caro. */
export const STARTING_ESTIMATES = Object.entries(PROJECT_TYPES)
  .map(([projectType, { label }]) => ({
    projectType,
    label,
    ...calcQuick({ ...DEFAULT_QUICK, projectType }).scenarios,
  }))
  .sort((a, b) => a.mid.price - b.mid.price);
