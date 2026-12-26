"use client";

import { useState, useMemo, useEffect, useId, useRef, useCallback, type ReactNode } from "react";
import Link from "next/link";
import { PRICES, euros, priceRange, thousands } from "@/content/prices";

// ── Supuestos de partida por tipo de proceso ─────────────────────────────────

const PRESETS = {
  "entrada-datos": {
    label: "Entrada de datos",
    desc: "Formularios, registros, actualización de sistemas",
    automPot: 85,
    errorCost: 75,
  },
  "facturas-pagos": {
    label: "Facturación y pagos",
    desc: "Facturas, cobros, pagos y conciliaciones",
    automPot: 80,
    errorCost: 120,
  },
  "reportes": {
    label: "Generación de informes",
    desc: "Informes periódicos, paneles y exportaciones",
    automPot: 85,
    errorCost: 50,
  },
  "integraciones-erp": {
    label: "Sincronización ERP/CRM",
    desc: "Conectores entre sistemas, migración de datos",
    automPot: 90,
    errorCost: 100,
  },
  "onboarding": {
    label: "Altas",
    desc: "Clientes, empleados, proveedores, contratos",
    automPot: 70,
    errorCost: 200,
  },
  "aprobaciones": {
    label: "Flujos de aprobación",
    desc: "Visados, validaciones, flujos de firma",
    automPot: 60,
    errorCost: 80,
  },
  "atencion-cliente": {
    label: "Atención al cliente",
    desc: "Consultas, seguimientos y avisos",
    automPot: 65,
    errorCost: 60,
  },
  "otro": {
    label: "Otro proceso",
    desc: "",
    automPot: 65,
    errorCost: 75,
  },
} as const;

type PresetKey = keyof typeof PRESETS;

const INTEGRATION = {
  baja:  { label: "Baja: solo APIs estándar",      mult: 1.00 },
  media: { label: "Media: un ERP o un CRM",        mult: 1.25 },
  alta:  { label: "Alta: sistemas antiguos o SAP", mult: 1.60 },
} as const;
type IntegrationKey = keyof typeof INTEGRATION;

const SCENARIOS = {
  conservador: { label: "Conservador", mult: 0.60, note: "Un 40 % menos de ahorro que en el escenario base." },
  base:        { label: "Base",        mult: 1.00, note: "Las cifras, tal como están en el formulario." },
  optimista:   { label: "Optimista",   mult: 1.25, note: "Hasta un 25 % más, si el proceso está muy definido." },
} as const;
type ScenarioKey = keyof typeof SCENARIOS;

const DISCOUNT = 0.10;
const Y1_DIP   = 0.90;

// ── Industry starter templates ───────────────────────────────────────────────

type StarterProc = { tipo: PresetKey; nombre: string; horasMes: string; personas: string; costeHora: string; erroresMes: string };

interface Industry {
  key: string;
  label: string;
  tagline: string;
  svg: ReactNode;
  project: { costeDesarrollo: string; integracion: IntegrationKey; licencias: string };
  procs: StarterProc[];
}

const INDUSTRIES: Industry[] = [
  {
    key: "ecommerce",
    label: "E-commerce",
    tagline: "Pedidos, devoluciones, stock",
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3h2l2.4 12.4a2 2 0 002 1.6h8.7a2 2 0 002-1.6L22 7H6" /><circle cx="9" cy="20" r="1.5" /><circle cx="18" cy="20" r="1.5" /></svg>,
    project: { costeDesarrollo: "22000", integracion: "media", licencias: "1200" },
    procs: [
      { tipo: "integraciones-erp", nombre: "Stock y precios", horasMes: "35", personas: "2", costeHora: "26", erroresMes: "8" },
      { tipo: "atencion-cliente",  nombre: "Devoluciones",    horasMes: "60", personas: "3", costeHora: "22", erroresMes: "6" },
    ],
  },
  {
    key: "industria",
    label: "Industria",
    tagline: "Producción, compras, calidad",
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21V10l6 4V10l6 4V10l6 4v7H3z" /><path d="M7 17h2M13 17h2M17 17h1" /></svg>,
    project: { costeDesarrollo: "32000", integracion: "alta", licencias: "2400" },
    procs: [
      { tipo: "integraciones-erp", nombre: "Datos de planta",   horasMes: "50", personas: "2", costeHora: "32", erroresMes: "4" },
      { tipo: "reportes",          nombre: "Partes diarios",    horasMes: "30", personas: "1", costeHora: "28", erroresMes: "2" },
      { tipo: "aprobaciones",      nombre: "Órdenes de compra", horasMes: "25", personas: "2", costeHora: "35", erroresMes: "3" },
    ],
  },
  {
    key: "servicios",
    label: "Servicios",
    tagline: "Facturación, informes",
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 7h16M4 12h16M4 17h10" /><circle cx="18" cy="17" r="2" /></svg>,
    project: { costeDesarrollo: "18000", integracion: "media", licencias: "600" },
    procs: [
      { tipo: "facturas-pagos", nombre: "Facturación mensual", horasMes: "40", personas: "1", costeHora: "30", erroresMes: "5" },
      { tipo: "reportes",       nombre: "Informe de horas",    horasMes: "35", personas: "2", costeHora: "28", erroresMes: "3" },
    ],
  },
  {
    key: "saas",
    label: "SaaS",
    tagline: "Altas, cobros",
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M7 9h10M7 13h6M7 17h4" /></svg>,
    project: { costeDesarrollo: "24000", integracion: "baja", licencias: "1800" },
    procs: [
      { tipo: "onboarding",     nombre: "Cuentas nuevas",    horasMes: "28", personas: "2", costeHora: "35", erroresMes: "2" },
      { tipo: "facturas-pagos", nombre: "Recibos devueltos", horasMes: "22", personas: "1", costeHora: "32", erroresMes: "4" },
    ],
  },
  {
    key: "logistica",
    label: "Logística",
    tagline: "Albaranes, transporte, trazabilidad",
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 7h11v10H3zM14 10h5l2 3v4h-7" /><circle cx="7" cy="19" r="1.5" /><circle cx="18" cy="19" r="1.5" /></svg>,
    project: { costeDesarrollo: "26000", integracion: "alta", licencias: "1500" },
    procs: [
      { tipo: "integraciones-erp", nombre: "Transportistas",       horasMes: "45", personas: "2", costeHora: "24", erroresMes: "10" },
      { tipo: "entrada-datos",     nombre: "Albaranes y entregas", horasMes: "55", personas: "3", costeHora: "20", erroresMes: "12" },
    ],
  },
  {
    key: "custom",
    label: "Personalizado",
    tagline: "Empezar desde cero",
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12h14" /></svg>,
    project: { costeDesarrollo: "18000", integracion: "media", licencias: "0" },
    procs: [
      { tipo: "entrada-datos", nombre: "", horasMes: "40", personas: "2", costeHora: "25", erroresMes: "5" },
    ],
  },
];

// ── Types ─────────────────────────────────────────────────────────────────────

interface Process {
  id: string;
  nombre:    string;
  tipo:      PresetKey;
  horasMes:  string;
  personas:  string;
  costeHora: string;
  erroresMes: string;
  costeError: string;
  automPot:   string;
}

interface Project {
  costeDesarrollo: string;
  integracion:     IntegrationKey;
  licencias:       string;
  mantenimientoPct: string;
}

const MAX_PROCS = 5;

// ── Pure helpers ──────────────────────────────────────────────────────────────

/** Un campo vacío, negativo o que no es un número cuenta como cero. El tope evita que una cifra absurda acabe en «Infinity €». */
function n(s: string): number {
  const v = parseFloat(String(s).replace(",", "."));
  return v > 0 ? Math.min(v, 1e7) : 0;
}

function eur(v: number): string {
  return euros(Math.round(v));
}

function num(v: number, d = 1): string {
  return v.toLocaleString("es-ES", { maximumFractionDigits: d });
}

/** «1 mes», «1,1 meses»: decide por lo que se lee, ya redondeado. */
const unit = (text: string, one: string, many: string) => `${text} ${text === "1" ? one : many}`;

function mkId(): string { return Math.random().toString(36).slice(2, 9); }

function procFromStarter(s: StarterProc): Process {
  return {
    id: mkId(),
    nombre: s.nombre,
    tipo: s.tipo,
    horasMes: s.horasMes,
    personas: s.personas,
    costeHora: s.costeHora,
    erroresMes: s.erroresMes,
    costeError: String(PRESETS[s.tipo].errorCost),
    automPot:   String(PRESETS[s.tipo].automPot),
  };
}

// ── Model ─────────────────────────────────────────────────────────────────────

function calcProcess(p: Process, scenario: ScenarioKey) {
  const horasMes = n(p.horasMes) * n(p.personas);
  const laborMes = horasMes * n(p.costeHora);
  if (laborMes === 0) return null;
  const costeMes = laborMes + n(p.erroresMes) * n(p.costeError);
  // El tope va después del escenario: en el optimista, un 90 % × 1,25 ahorraría más de lo que cuesta el proceso.
  const autom    = Math.min(95, n(p.automPot) * SCENARIOS[scenario].mult) / 100;
  return { costeMes, ahorroMes: costeMes * autom, horasRec: horasMes * autom };
}

function sumProcs(procs: Process[], scenario: ScenarioKey) {
  const rows = procs.map((p) => calcProcess(p, scenario)).filter((r) => r !== null);
  const sum = (k: "costeMes" | "ahorroMes" | "horasRec") => rows.reduce((s, r) => s + r[k], 0);
  return { costeMes: sum("costeMes"), ahorroMes: sum("ahorroMes"), horasRec: sum("horasRec"), nProcs: rows.length };
}

function calcAll(procs: Process[], proj: Project, scenario: ScenarioKey) {
  const total = sumProcs(procs, scenario);
  if (total.nProcs === 0) return null;

  const licAnual  = n(proj.licencias);
  const devTotal  = n(proj.costeDesarrollo) * INTEGRATION[proj.integracion].mult;
  const maintAnu  = devTotal * n(proj.mantenimientoPct) / 100 + licAnual;
  const totalInv  = devTotal + licAnual;

  const ahorroAnual = total.ahorroMes * 12;

  const years = [1, 2, 3].map((y) => {
    const benef = ahorroAnual * (y === 1 ? Y1_DIP : 1);
    const coste = y === 1 ? totalInv : maintAnu;
    return { y, benef, coste, neto: benef - coste };
  });

  // La inversión se paga al empezar: ya va en el valor inicial y no se resta otra vez en el primer año.
  const npv  = years.reduce((s, r) => s + (r.y === 1 ? r.benef : r.neto) / Math.pow(1 + DISCOUNT, r.y), -totalInv);
  const roi3 = (years.reduce((s, r) => s + r.neto, 0) / totalInv) * 100;

  // El retorno sale de la misma caja que pinta la gráfica: el mes en que el acumulado deja de ser negativo.
  const [y1, y2] = years;
  const pendiente = totalInv - y1.benef;
  const payback =
    pendiente <= 0 ? (12 * totalInv) / y1.benef
    : y2.neto > 0  ? 12 + (12 * pendiente) / y2.neto
    : Infinity;

  return {
    ...total,
    ahorroAnual,
    benefLow:  sumProcs(procs, "conservador").ahorroMes * 12,
    benefHigh: sumProcs(procs, "optimista").ahorroMes * 12,
    ftes: total.horasRec / 160,
    totalInv, maintAnu,
    payback, roi3, npv,
    years,
    oportunidad: payback <= 12 ? "alta" : payback <= 24 ? "media" : "baja",
  } as const;
}

// ── Design primitives (sistema corporativo claro) ────────────────────────────

/** Tarjeta plana: fondo blanco, borde fino, sin sombra. */
const SURFACE = "border border-line bg-page";

const INPUT_CLS =
  "w-full border border-line-strong bg-page px-3 py-2.5 text-sm text-ink";

function Label({ id, children, info, suffix }: { id: string; children: ReactNode; info?: string; suffix?: ReactNode }) {
  return (
    <div className="relative mb-2 flex items-center gap-1.5 text-sm font-medium text-ink">
      <label htmlFor={id}>{children}</label>
      {info && <InfoDot text={info} />}
      {suffix && <span className="ml-auto whitespace-nowrap text-xs font-semibold tabular-nums text-brand">{suffix}</span>}
    </div>
  );
}

function NumInput({
  id, value, onChange, placeholder, prefix, suffix, min = 0, step,
}: { id: string; value: string; onChange: (v: string) => void; placeholder?: string; prefix?: string; suffix?: string; min?: number; step?: number }) {
  return (
    <div className="relative">
      {prefix && <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-mute">{prefix}</span>}
      <input
        id={id} type="number" min={min} step={step} value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className={`${INPUT_CLS} tabular-nums ${prefix ? "pl-7" : ""} ${suffix ? "pr-12" : ""}`}
      />
      {suffix && <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-mute">{suffix}</span>}
    </div>
  );
}

function InfoDot({ text }: { text: string }) {
  return (
    <span tabIndex={0} className="group/info -m-2 inline-flex p-2">
      <span className="inline-flex h-4 w-4 cursor-help select-none items-center justify-center border border-line-strong text-[10px] font-semibold text-mute transition-colors hover:border-ink hover:text-ink">?</span>
      <span className="pointer-events-none absolute bottom-full left-0 z-30 mb-2 w-56 border border-line bg-page px-3 py-2.5 text-xs font-normal normal-case leading-snug tracking-normal text-soft opacity-0 transition-opacity group-hover/info:opacity-100 group-focus/info:opacity-100">
        {text}
      </span>
    </span>
  );
}

// ── Process Card — premium panel ─────────────────────────────────────────────

interface ProcessCardProps {
  proc: Process;
  idx: number;
  scenario: ScenarioKey;
  canRemove: boolean;
  onChange(id: string, k: keyof Process, v: string): void;
  onRemove(id: string): void;
}

function ProcessCard({ proc, idx, scenario, canRemove, onChange, onRemove }: ProcessCardProps) {
  // proc.id no vale para unir rótulo y campo: es aleatorio y no coincide entre el servidor y el navegador
  const uid = useId();
  const preset = PRESETS[proc.tipo];
  const subtotal = useMemo(() => calcProcess(proc, scenario), [proc, scenario]);

  return (
    <div className={SURFACE}>
      {/* Header */}
      <div className="flex items-center gap-3 px-5 py-4">
        <span className="hidden h-7 w-7 shrink-0 items-center justify-center border border-line text-[11px] font-medium tabular-nums text-ink sm:inline-flex">
          {String(idx + 1).padStart(2, "0")}
        </span>
        <input
          type="text"
          value={proc.nombre}
          onChange={e => onChange(proc.id, "nombre", e.target.value)}
          placeholder={`Nombre del proceso ${idx + 1}`}
          aria-label={`Nombre del proceso ${idx + 1}`}
          className="min-w-0 flex-1 border border-line bg-page px-3 py-1.5 text-[15px] font-medium text-ink"
        />
        {subtotal && (
          <span className="hidden items-center border border-line px-2.5 py-1 text-[11px] font-medium tabular-nums text-ink sm:inline-flex">
            Ahorra {eur(subtotal.ahorroMes)} al mes
          </span>
        )}
        {canRemove && (
          <button
            type="button"
            onClick={() => onRemove(proc.id)}
            aria-label="Eliminar proceso"
            className="no-print inline-flex h-7 w-7 shrink-0 items-center justify-center text-mute transition-colors hover:text-ink"
          >
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              <path d="M3 3l10 10M13 3L3 13" />
            </svg>
          </button>
        )}
      </div>

      <div className="space-y-5 border-t border-line px-5 py-5">
        {/* Type */}
        <div>
          <Label id={`${uid}-tipo`} info="Cada tipo trae de partida una parte automatizable y un coste por error. Son supuestos nuestros. Cámbialos por tus datos.">
            Tipo de proceso
          </Label>
          <select
            id={`${uid}-tipo`}
            value={proc.tipo}
            onChange={e => onChange(proc.id, "tipo", e.target.value)}
            className={INPUT_CLS}
          >
            {(Object.keys(PRESETS) as PresetKey[]).map(k => (
              <option key={k} value={k}>{PRESETS[k].label}</option>
            ))}
          </select>
          {preset.desc && <p className="mt-2 text-[13px] text-mute">{preset.desc}</p>}
        </div>

        {/* Fields */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <Label id={`${uid}-horas`} info="Las que dedica cada persona a este proceso en un mes.">Horas al mes</Label>
            <NumInput id={`${uid}-horas`} value={proc.horasMes} onChange={v => onChange(proc.id, "horasMes", v)} placeholder="40" suffix="h" />
          </div>
          <div>
            <Label id={`${uid}-personas`}>Personas</Label>
            <NumInput id={`${uid}-personas`} value={proc.personas} min={1} onChange={v => onChange(proc.id, "personas", v)} placeholder="2" />
          </div>
          <div>
            <Label id={`${uid}-hora`} info="Lo que te cuesta una hora de esa persona, con la Seguridad Social incluida.">Coste por hora</Label>
            <NumInput id={`${uid}-hora`} value={proc.costeHora} onChange={v => onChange(proc.id, "costeHora", v)} placeholder="25" prefix="€" />
          </div>
          <div>
            <Label id={`${uid}-errores`} info="Los que alguien corrige a mano cada mes, como una factura mal emitida.">Errores al mes</Label>
            <NumInput id={`${uid}-errores`} value={proc.erroresMes} onChange={v => onChange(proc.id, "erroresMes", v)} placeholder="5" />
          </div>
          <div>
            <Label id={`${uid}-error`} info={`Lo que cuesta detectar un error y corregirlo. Partimos de ${preset.errorCost} €: es un supuesto nuestro.`}>
              Coste por error
            </Label>
            <NumInput id={`${uid}-error`} value={proc.costeError} onChange={v => onChange(proc.id, "costeError", v)} placeholder={String(preset.errorCost)} prefix="€" />
          </div>
          <div>
            <Label id={`${uid}-autom`} suffix={`${proc.automPot} %`} info={`Parte del trabajo que puede hacer un programa. Partimos del ${preset.automPot} %: es un supuesto nuestro.`}>
              Automatizable
            </Label>
            <div className="relative border border-line bg-surface px-3.5 py-3">
              <input
                id={`${uid}-autom`} type="range" min="20" max="95" step="5"
                value={proc.automPot}
                onChange={e => onChange(proc.id, "automPot", e.target.value)}
                className="h-6 w-full cursor-pointer accent-brand-600"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Cashflow chart ───────────────────────────────────────────────────────────

interface YearRow { y: number; benef: number; coste: number; neto: number; }

function CashflowChart({ years, invest, paybackMonths }: { years: YearRow[]; invest: number; paybackMonths: number }) {
  const MONTHS = 36;
  const monthly = years.map((y) => ({
    benefMonth: y.benef / 12,
    costMonth:  y.y === 1 ? 0 : y.coste / 12,
  }));
  const W = 280, H = 160, PADL = 54, PADR = 18, PADT = 14, PADB = 26;
  const IW = W - PADL - PADR;
  const IH = H - PADT - PADB;

  const points: { x: number; y: number }[] = [];
  let cum = -invest;
  points.push({ x: 0, y: cum });
  for (let m = 1; m <= MONTHS; m++) {
    const yr = Math.ceil(m / 12) - 1;
    cum += monthly[yr].benefMonth - monthly[yr].costMonth;
    points.push({ x: m, y: cum });
  }
  const cumMin = Math.min(...points.map(p => p.y), 0);
  const cumMax = Math.max(...points.map(p => p.y), 0);
  const range  = Math.max(1, cumMax - cumMin);

  const xAt = (m: number) => PADL + (m / MONTHS) * IW;
  const yAt = (v: number) => PADT + IH - ((v - cumMin) / range) * IH;
  const zeroY = yAt(0);

  const path = points.map((p, i) => `${i === 0 ? "M" : "L"}${xAt(p.x).toFixed(1)},${yAt(p.y).toFixed(1)}`).join(" ");
  const area = `${path} L${xAt(MONTHS)},${zeroY} L${xAt(0)},${zeroY} Z`;

  const pbX = paybackMonths > 0 && paybackMonths <= MONTHS ? xAt(paybackMonths) : null;
  // El rótulo del retorno va al lado donde cabe: pasado el mes 18, a la izquierda de su línea.
  const pbLeft = paybackMonths > 18;

  // Colores con las variables del tema: la gráfica se lee en Día y en Noche.
  // overflow-visible: los rótulos de los ejes («-23.100 €», «Mes 36») no caben en el viewBox y salían cortados.
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-md overflow-visible" role="img" aria-label="Caja acumulada mes a mes durante tres años">
      <line x1={PADL} x2={W - PADR} y1={zeroY} y2={zeroY} stroke="var(--line-strong)" strokeWidth="1" strokeDasharray="4 4" />

      {[12, 24, 36].map((m) => (
        <g key={m}>
          <line x1={xAt(m)} x2={xAt(m)} y1={PADT} y2={PADT + IH} stroke="var(--line)" />
          <text x={xAt(m)} y={H - 8} textAnchor="middle" fontSize="10" fontWeight="500" fill="var(--mute)">
            Mes {m}
          </text>
        </g>
      ))}

      {[...new Set([cumMax, 0, cumMin])].filter((v) => v === 0 || Math.abs(yAt(v) - zeroY) > 11).map((v) => (
        <text key={v} x={PADL - 8} y={yAt(v) + 3} textAnchor="end" fontSize="10" fontWeight="500" fill="var(--soft)">{eur(v)}</text>
      ))}

      <path d={area} fill="var(--brand)" fillOpacity="0.1" />
      <path d={path} fill="none" stroke="var(--brand)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

      {pbX !== null && (
        <g>
          <line x1={pbX} x2={pbX} y1={PADT} y2={PADT + IH} stroke="var(--ink)" strokeWidth="1" strokeDasharray="4 3" />
          <circle cx={pbX} cy={zeroY} r="4" fill="var(--bg)" stroke="var(--ink)" strokeWidth="2" />
          <text x={pbLeft ? pbX - 7 : pbX + 7} y={PADT + 9} textAnchor={pbLeft ? "end" : "start"} fontSize="10" fontWeight="600" fill="var(--ink)">
            Recuperas en {unit(num(paybackMonths), "mes", "meses")}
          </text>
        </g>
      )}
    </svg>
  );
}

// ── Opportunity ───────────────────────────────────────────────────────────────

const OPP = {
  alta:  { cls: "border-ink text-ink", label: "Oportunidad alta" },
  media: { cls: "border-line-strong text-soft", label: "Oportunidad media" },
  baja:  { cls: "border-line text-mute", label: "Oportunidad baja" },
} as const;

// ── URL state ────────────────────────────────────────────────────────────────

function encodeState(procs: Process[], project: Project, scenario: ScenarioKey): string {
  const payload = { p: procs.map(({ id: _id, ...r }) => r), j: project, s: scenario };
  try { return btoa(encodeURIComponent(JSON.stringify(payload))); } catch { return ""; }
}
/** Un enlace puede llegar cortado o manipulado: si algo no encaja, se ignora entero y se abre la plantilla. */
function decodeState(s: string): { procs: Process[]; project: Project; scenario: ScenarioKey } | null {
  try {
    const { p, j, s: scenario } = JSON.parse(decodeURIComponent(atob(s)));
    const nums = (o: Record<string, unknown>, keys: string[]) => keys.every((k) => typeof o[k] === "string" && Number.isFinite(Number(o[k])));
    const between = (v: string, min: number, max: number) => n(v) >= min && n(v) <= max;
    const ok =
      Array.isArray(p) && p.length > 0 && p.length <= MAX_PROCS &&
      p.every((r) =>
        Object.hasOwn(PRESETS, r.tipo) &&
        typeof r.nombre === "string" &&
        nums(r, ["horasMes", "personas", "costeHora", "erroresMes", "costeError", "automPot"]) &&
        between(r.automPot, 20, 95)) &&
      Object.hasOwn(INTEGRATION, j.integracion) &&
      nums(j, ["costeDesarrollo", "licencias", "mantenimientoPct"]) &&
      between(j.mantenimientoPct, 0, 30) &&
      Object.hasOwn(SCENARIOS, scenario);
    return ok ? { procs: p.map((r) => ({ ...r, id: mkId() })), project: j, scenario } : null;
  } catch { return null; }
}

const DEFAULT_PROJECT: Project = {
  costeDesarrollo: "18000",
  integracion: "media",
  licencias: "0",
  mantenimientoPct: "17",
};

const STARTER_DEFAULT = INDUSTRIES.find(i => i.key === "servicios")!;

// ── Section header ────────────────────────────────────────────────────────────

function SectionHead({ step, title, caption }: { step: string; title: string; caption?: string }) {
  return (
    <div className="mb-6 flex items-start gap-5">
      <span className="text-2xl font-light leading-none tabular-nums tracking-tight text-faint sm:text-3xl">
        {step}
      </span>
      <div>
        <h2 className="text-h3">{title}</h2>
        {caption && <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-soft">{caption}</p>}
      </div>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────

export default function RoiCalculator() {
  const [procs,    setProcs]    = useState<Process[]>(() => STARTER_DEFAULT.procs.map(procFromStarter));
  const [project,  setProject]  = useState<Project>(() => ({ ...DEFAULT_PROJECT, ...STARTER_DEFAULT.project }));
  const [scenario, setScenario] = useState<ScenarioKey>("base");
  const [activeIndustry, setActiveIndustry] = useState<string>(STARTER_DEFAULT.key);
  const [shareStatus, setShareStatus] = useState<"idle" | "copied">("idle");
  const [showMethodology, setShowMethodology] = useState(false);
  const calcSectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const s = new URLSearchParams(window.location.search).get("c");
    if (!s) return;
    const decoded = decodeState(s);
    if (decoded) {
      setProcs(decoded.procs);
      setProject(decoded.project);
      setScenario(decoded.scenario);
      setActiveIndustry("");
    }
  }, []);

  const loadIndustry = (ind: Industry) => {
    setProcs(ind.procs.map(procFromStarter));
    setProject((prev) => ({ ...prev, ...ind.project }));
    setActiveIndustry(ind.key);
    calcSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const addProc = () => {
    if (procs.length < MAX_PROCS)
      setProcs(prev => [...prev, procFromStarter({ tipo: "otro", nombre: "", horasMes: "20", personas: "1", costeHora: "25", erroresMes: "2" })]);
  };
  const removeProc = (id: string) => setProcs(prev => prev.filter(p => p.id !== id));
  const updateProc = useCallback((id: string, k: keyof Process, v: string) => {
    setProcs(prev => prev.map(proc => {
      if (proc.id !== id) return proc;
      if (k === "tipo") {
        const preset = PRESETS[v as PresetKey];
        return { ...proc, tipo: v as PresetKey, automPot: String(preset.automPot), costeError: String(preset.errorCost) };
      }
      return { ...proc, [k]: v };
    }));
  }, []);

  const updateProj = (k: keyof Project, v: string) => setProject(prev => ({ ...prev, [k]: v }));

  const R = useMemo(() => calcAll(procs, project, scenario), [procs, project, scenario]);
  const recovers = R !== null && R.payback <= 36;
  const paybackLabel = R && (R.payback < 1 ? "menos de un mes" : unit(num(R.payback), "mes", "meses"));

  const handleShare = async () => {
    const encoded = encodeState(procs, project, scenario);
    const url = `${window.location.origin}${window.location.pathname}?c=${encodeURIComponent(encoded)}`;
    try {
      await navigator.clipboard.writeText(url);
      setShareStatus("copied");
      setTimeout(() => setShareStatus("idle"), 2200);
    } catch { /* silent */ }
  };

  const handlePrint = () => window.print();

  return (
    <div className="scroll-mt-24 space-y-10" ref={calcSectionRef}>

      {/* ── 01 INDUSTRIES ──────────────────────────────────────────────── */}
      <section className="no-print">
        <SectionHead
          step="01"
          title="Empieza con una plantilla"
          caption="Cada sector trae procesos y cifras de partida. Son supuestos nuestros. Cámbialos por tus datos."
        />

        <div className="grid grid-cols-2 gap-px bg-line md:grid-cols-3 lg:grid-cols-6">
          {INDUSTRIES.map((ind) => {
            const active = activeIndustry === ind.key;
            return (
              <button
                key={ind.key}
                type="button"
                onClick={() => loadIndustry(ind)}
                aria-pressed={active}
                className={`relative flex flex-col items-start p-4 text-left transition-colors ${
                  active ? "bg-surface" : "bg-page hover:bg-surface"
                }`}
              >
                <span className={`mb-3 inline-flex h-10 w-10 items-center justify-center border ${
                  active ? "border-ink text-ink" : "border-line text-soft"
                }`}>
                  <span className="h-5 w-5">{ind.svg}</span>
                </span>
                <p className="text-[13px] font-semibold leading-tight tracking-tight text-ink">{ind.label}</p>
                <p className="mt-1 text-[11px] leading-snug text-mute">{ind.tagline}</p>
                {active && <span aria-hidden className="absolute inset-x-0 top-0 h-0.5 bg-brand" />}
              </button>
            );
          })}
        </div>
      </section>

      {/* ── MAIN GRID ──────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_400px] items-start">

        {/* ── FORM ─────────────────────────────────────────────────────── */}
        <div className="space-y-10">

          {/* 02 Procesos */}
          <section>
            <div className="flex items-start justify-between gap-4 mb-6">
              <SectionHead
                step="02"
                title="Tu operación, hoy"
                caption={`Añade hasta ${MAX_PROCS} procesos que hoy se hagan a mano.`}
              />
              {procs.length < MAX_PROCS && (
                <button
                  type="button"
                  onClick={addProc}
                  className="no-print mt-1 inline-flex shrink-0 items-center gap-2 border border-line-strong px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-ink"
                >
                  <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden>
                    <path d="M8 2v12M2 8h12" />
                  </svg>
                  Añadir
                </button>
              )}
            </div>

            <div className="space-y-4">
              {procs.map((proc, i) => (
                <ProcessCard
                  key={proc.id}
                  proc={proc}
                  idx={i}
                  scenario={scenario}
                  canRemove={procs.length > 1}
                  onChange={updateProc}
                  onRemove={removeProc}
                />
              ))}
            </div>
          </section>

          {/* 03 Inversión */}
          <section>
            <SectionHead
              step="03"
              title="La inversión"
              caption="Pon el coste de desarrollo. La complejidad suma lo que cuesta conectar sistemas antiguos."
            />

            <div className={`${SURFACE} p-5 sm:p-6 space-y-6`}>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <Label id="roi-desarrollo" info="Se paga una vez: análisis, desarrollo, pruebas y puesta en marcha.">
                    Coste de desarrollo
                  </Label>
                  <NumInput id="roi-desarrollo" value={project.costeDesarrollo} onChange={v => updateProj("costeDesarrollo", v)} placeholder="18000" prefix="€" />
                  <p className="mt-2 text-[13px] text-mute">
                    {PRICES["automatizacion-integraciones"].scope}: {priceRange("automatizacion-integraciones")}.
                    Todos los importes, en{" "}
                    <Link href="/area/sevilla" className="text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-brand">
                      Software a medida en Sevilla: precios y plazos
                    </Link>
                    .
                  </p>
                </div>

                <div>
                  <Label id="roi-integracion" info="Un sistema antiguo o sin API da más trabajo al conectarlo.">
                    Complejidad de la integración
                  </Label>
                  <select
                    id="roi-integracion"
                    value={project.integracion}
                    onChange={e => updateProj("integracion", e.target.value as IntegrationKey)}
                    className={INPUT_CLS}
                  >
                    {(Object.entries(INTEGRATION) as [IntegrationKey, typeof INTEGRATION[IntegrationKey]][]).map(([k, v]) => (
                      <option key={k} value={k}>{v.label}</option>
                    ))}
                  </select>
                  <p className="mt-2 text-[13px] text-mute">Multiplica el desarrollo por {num(INTEGRATION[project.integracion].mult, 2)}</p>
                </div>

                <div>
                  <Label id="roi-licencias" info="Programas de pago que necesite la automatización. Pon 0 si no hay ninguno.">
                    Licencias anuales
                  </Label>
                  <NumInput id="roi-licencias" value={project.licencias} onChange={v => updateProj("licencias", v)} placeholder="0" prefix="€" suffix="/año" />
                </div>

                <div>
                  <Label id="roi-mantenimiento" suffix={`${project.mantenimientoPct} %`} info={`Correcciones y mejoras desde el segundo año, como parte del desarrollo. Partimos del ${DEFAULT_PROJECT.mantenimientoPct} %: es un supuesto nuestro.`}>
                    Mantenimiento anual
                  </Label>
                  <div className="relative border border-line bg-surface px-3.5 py-3">
                    <input
                      id="roi-mantenimiento" type="range" min="0" max="30" step="1"
                      value={project.mantenimientoPct}
                      onChange={e => updateProj("mantenimientoPct", e.target.value)}
                      className="h-6 w-full cursor-pointer accent-brand-600"
                    />
                  </div>
                </div>
              </div>

              {/* Investment summary */}
              {n(project.costeDesarrollo) > 0 && (
                <div className="grid gap-x-6 gap-y-4 border-t border-line pt-6 sm:grid-cols-3">
                  {[
                    { k: "Desarrollo", v: eur(n(project.costeDesarrollo) * INTEGRATION[project.integracion].mult) },
                    { k: "Licencias, año 1", v: eur(n(project.licencias)) },
                    { k: "Cada año después", v: eur(n(project.costeDesarrollo) * INTEGRATION[project.integracion].mult * (n(project.mantenimientoPct) / 100) + n(project.licencias)) },
                  ].map((s) => (
                    <div key={s.k}>
                      <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">{s.k}</p>
                      <p className="text-lg font-semibold tabular-nums tracking-tight text-ink">{s.v}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        </div>

        {/* ── RESULTS (sticky) ────────────────────────────────────────── */}
        <aside className="under-nav lg:sticky space-y-4">

          {/* Scenario */}
          <div className={`${SURFACE} p-4`}>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">
              Escenario
            </p>
            <div className="grid grid-cols-3 gap-px bg-line">
              {(Object.keys(SCENARIOS) as ScenarioKey[]).map(k => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setScenario(k)}
                  aria-pressed={scenario === k}
                  className={`py-2 text-xs font-medium transition-colors ${
                    scenario === k
                      ? "bg-ink text-page"
                      : "bg-page text-soft hover:bg-surface"
                  }`}
                >
                  {SCENARIOS[k].label}
                </button>
              ))}
            </div>
            <p className="mt-3 text-[13px] text-mute">
              {SCENARIOS[scenario].note}
            </p>
          </div>

          {!R ? (
            <div className={`${SURFACE} p-10 text-center`}>
              <p className="text-sm text-mute">Pon las horas, las personas y el coste por hora para ver el resultado.</p>
            </div>
          ) : (
            <>
              {/* Hero metric panel */}
              <div className={`${SURFACE} p-6`}>
                {R.totalInv > 0 && (
                  <p className={`mb-5 inline-flex items-center border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] ${OPP[R.oportunidad].cls}`}>
                    {OPP[R.oportunidad].label}
                  </p>
                )}

                <div>
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">
                    Ahorro al año
                  </p>
                  <p className="text-[clamp(1.75rem,9vw,2.6rem)] font-semibold leading-[0.95] tabular-nums tracking-tight text-ink">
                    {eur(R.ahorroAnual)}
                  </p>

                  {/* Confidence band */}
                  <div className="mt-5">
                    <div className="relative h-1.5 w-full overflow-hidden bg-line">
                      {(() => {
                        const total = Math.max(1, R.benefHigh);
                        const lowPct  = (R.benefLow / total) * 100;
                        const midPct  = (R.ahorroAnual / total) * 100;
                        return (
                          <>
                            <div
                              className="absolute inset-y-0 bg-brand-600"
                              style={{ left: `${lowPct}%`, width: `${100 - lowPct}%` }}
                            />
                            <div
                              className="absolute -top-1 h-[14px] w-[2px] bg-ink"
                              style={{ left: `calc(${midPct}% - 1px)` }}
                            />
                          </>
                        );
                      })()}
                    </div>
                    <div className="mt-2 flex flex-wrap justify-between gap-x-4 text-xs tabular-nums text-mute">
                      <span>Conservador: {eur(R.benefLow)}</span>
                      <span>Optimista: {eur(R.benefHigh)}</span>
                    </div>
                  </div>

                  <p className="mt-6 border-t border-line pt-5 text-[13px] leading-relaxed text-soft">
                    Liberas <strong className="font-semibold text-ink">{unit(thousands(Math.round(R.horasRec)), "hora", "horas")} al mes</strong>
                    {R.totalInv === 0 ? "." : recovers ? (
                      <> y recuperas la inversión en <strong className="whitespace-nowrap font-semibold text-ink">{paybackLabel}</strong>.</>
                    ) : ", pero con estas cifras no recuperas la inversión en tres años."}
                  </p>

                  {R.totalInv > 0 && (
                    <dl className="mt-5 divide-y divide-line border-t border-line text-[13px]">
                      {[
                        { k: "Plazo para recuperar la inversión", v: recovers ? paybackLabel : "Más de 3 años" },
                        { k: "Valor del proyecto a 3 años (VAN)", v: eur(R.npv) },
                        { k: "ROI a 3 años", v: `${thousands(Math.round(R.roi3))} %` },
                      ].map((s) => (
                        <div key={s.k} className="flex items-baseline justify-between gap-3 py-2.5">
                          <dt className="text-mute">{s.k}</dt>
                          <dd className="font-semibold tabular-nums text-ink">{s.v}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </div>
              </div>

              {/* Chart */}
              <div className={`${SURFACE} print-break-inside-avoid p-5`}>
                <div className="mb-4 flex items-baseline justify-between">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">
                    Caja acumulada
                  </p>
                  <span className="text-xs text-faint">{R.nProcs} proceso{R.nProcs > 1 ? "s" : ""}</span>
                </div>
                <CashflowChart years={R.years} invest={R.totalInv} paybackMonths={R.payback} />
              </div>

              {/* Details */}
              <div className={`${SURFACE} p-5`}>
                <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">
                  Detalle
                </p>
                <dl className="divide-y divide-line border-t border-line text-[13px]">
                  {[
                    { k: "El proceso cuesta hoy, al mes", v: eur(R.costeMes) },
                    { k: "Ahorro al mes",                 v: eur(R.ahorroMes) },
                    { k: "Jornadas completas liberadas",  v: num(R.ftes) },
                    { k: "Mantenimiento y licencias, al año", v: eur(R.maintAnu) },
                  ].map((s) => (
                    <div key={s.k} className="flex items-baseline justify-between gap-3 py-2.5">
                      <dt className="text-mute">{s.k}</dt>
                      <dd className="font-semibold tabular-nums text-ink">{s.v}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Actions */}
              <div className="no-print grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center justify-center gap-2 border border-line-strong px-3 py-2.5 text-xs font-medium text-ink transition-colors hover:border-ink"
                >
                  {shareStatus === "copied" ? (
                    <>
                      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M3 8l3 3 7-7" /></svg>
                      Copiado
                    </>
                  ) : (
                    <>
                      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                        <path d="M6 10l4-4M5 6a2 2 0 100 4 2 2 0 000-4zm6 0a2 2 0 100 4 2 2 0 000-4z" />
                      </svg>
                      Copiar enlace
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center justify-center gap-2 border border-line-strong px-3 py-2.5 text-xs font-medium text-ink transition-colors hover:border-ink"
                >
                  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M4 6V2h8v4M4 12H2V7h12v5h-2M4 10h8v4H4z" />
                  </svg>
                  Imprimir o PDF
                </button>
              </div>

              {/* CTA */}
              <div className="no-print band-dark p-6">
                <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">
                  Siguiente paso
                </p>
                <p className="mb-3 text-base font-semibold leading-snug tracking-tight text-white">
                  Repasamos estas cifras contigo.
                </p>
                <p className="mb-6 text-[13px] leading-relaxed text-soft">
                  Son 30 minutos y no cuestan nada. Miramos tus números y te decimos si compensa automatizarlo.
                </p>
                {/* Dentro del panel azul bg-page y text-ink se re-mapean (azul sobre azul): botón blanco fijo. */}
                <a
                  href="/#contacto"
                  className="inline-flex w-full items-center justify-center rounded-[2px] bg-white px-4 py-2.5 text-[13px] font-medium tracking-tight text-brand-700 transition-colors hover:bg-white/90"
                >
                  Pedir diagnóstico
                </a>
              </div>
            </>
          )}
        </aside>
      </div>

      {/* ── 04 METHODOLOGY ────────────────────────────────────────────── */}
      {R && (
        <section className={`${SURFACE} print-break-inside-avoid`}>
          <button
            type="button"
            onClick={() => setShowMethodology(v => !v)}
            className="no-print flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-surface sm:px-6"
            aria-expanded={showMethodology}
          >
            <div className="flex items-center gap-5">
              <span className="text-2xl font-light leading-none tabular-nums tracking-tight text-faint">
                04
              </span>
              <div>
                <p className="text-base font-semibold tracking-tight text-ink">Cómo sale cada cifra</p>
                <p className="mt-0.5 text-[13px] text-mute">Supuestos nuestros. Cámbialos por tus datos.</p>
              </div>
            </div>
            <svg viewBox="0 0 16 16" className={`h-4 w-4 text-mute transition-transform ${showMethodology ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              <path d="M4 6l4 4 4-4" />
            </svg>
          </button>

          <div className={`${showMethodology ? "block" : "hidden"} print:block border-t border-line`}>
            <div className="grid gap-10 p-5 sm:p-6 lg:grid-cols-2">
              <div>
                <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">
                  Fórmulas
                </p>
                <dl className="divide-y divide-line border-t border-line">
                  {[
                    ["Coste al mes",   "horas × personas × coste por hora + errores × coste por error"],
                    ["Ahorro al mes",  "coste al mes × parte automatizable × escenario"],
                    ["Inversión",      "desarrollo × complejidad + licencias del primer año"],
                    ["Plazo para recuperar la inversión", "mes en que el ahorro acumulado cubre lo que has pagado"],
                    ["VAN a 3 años",   `lo que ahorras menos lo que pagas cada año, descontado al ${DISCOUNT * 100} % anual, menos la inversión`],
                    ["ROI a 3 años",   "ahorro de los tres años menos todo lo pagado, dividido entre la inversión"],
                  ].map(([k, v]) => (
                    <div key={k} className="py-3">
                      <dt className="mb-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">{k}</dt>
                      <dd className="text-[13px] text-ink">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div>
                <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">
                  Supuestos
                </p>
                <ul className="divide-y divide-line border-t border-line text-[13px] leading-relaxed text-soft">
                  {[
                    "La parte automatizable y el coste por error de cada tipo de proceso los hemos fijado nosotros. No salen de ningún estudio.",
                    `El primer año cuenta el ${Y1_DIP * 100} % del ahorro, porque cuesta hacerse al cambio.`,
                    "El mantenimiento se paga desde el segundo año.",
                    "Nada se automatiza más de un 95 %, tampoco en el escenario optimista.",
                    "Una jornada completa son 160 horas al mes.",
                    "La oportunidad es alta si recuperas la inversión en 12 meses o menos, y media si tardas hasta 24.",
                  ].map((t, i) => (
                    <li key={i} className="flex gap-4 py-3">
                      <span className="flex-none font-medium tabular-nums text-faint">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-6 border-l-2 border-brand bg-surface px-4 py-3 text-[13px] leading-relaxed text-soft">
                  <strong className="font-semibold text-ink">Estimación orientativa.</strong> El resultado depende de cómo
                  esté hoy el proceso, de los programas que haya que conectar y de que el equipo lo use.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
