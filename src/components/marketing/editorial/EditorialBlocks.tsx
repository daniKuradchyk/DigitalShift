import Link from "next/link";
import Button from "@/components/common/Button";
import {
  getServices,
  type ServiceProblem,
  type ServiceScenario,
  type ServiceSlug,
  type ServiceStep,
} from "@/content/services";
import { HERO } from "@/content/home";
import { caseStudies } from "@/content/proof";

/**
 * Bloques editoriales — Server Components.
 * Sistema corporativo claro: blanco, tinta, líneas finas y un único acento azul.
 * Reveal via CSS (`animate-fade-up` + `delay-*`). Sin framer-motion.
 */

/* ────────────────────────────────────────────────────────────────
   PROBLEM NARRATIVE
   ──────────────────────────────────────────────────────────────── */
export function ProblemNarrative({
  intro,
  items,
}: {
  intro?: string;
  items: ServiceProblem[];
}) {
  return (
    <div>
      {intro && (
        <p className="mb-12 max-w-3xl text-lg leading-relaxed text-soft animate-fade-up">
          {intro}
        </p>
      )}

      <div className="divide-y divide-line border-t border-line">
        {items.map((item, i) => (
          <article
            key={item.title}
            className="grid grid-cols-12 gap-4 py-8 sm:gap-6 sm:py-10 animate-fade-up"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className="col-span-2 sm:col-span-1">
              <span className="text-xl sm:text-2xl font-light tabular-nums leading-none tracking-tight text-faint">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>

            <div className="col-span-10 sm:col-span-11 lg:col-span-7 lg:col-start-2">
              <h3 className="mb-3 text-xl sm:text-2xl font-semibold leading-tight tracking-tight text-ink">
                {item.title}
              </h3>
              <p className="max-w-2xl text-base leading-relaxed text-soft">
                {item.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────────
   DECISION DUO
   ──────────────────────────────────────────────────────────────── */
export function DecisionDuo({ yes, no }: { yes: string[]; no: string[] }) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
      <div className="border border-line bg-page p-7 sm:p-8 animate-fade-up">
        <div className="mb-5 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">
          <span aria-hidden className="inline-block h-px w-3 bg-brand" />
          Cuándo sí
        </div>
        <ul className="divide-y divide-line border-t border-line">
          {yes.map((item) => (
            <li
              key={item}
              className="py-3.5 text-[15px] leading-relaxed text-soft"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="border border-line bg-surface p-7 sm:p-8 animate-fade-up delay-100">
        <div className="mb-5 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">
          <span aria-hidden className="inline-block h-px w-3 bg-line-strong" />
          Cuándo no
        </div>
        <ul className="divide-y divide-line border-t border-line">
          {no.map((item) => (
            <li
              key={item}
              className="py-3.5 text-[15px] leading-relaxed text-mute"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────────
   SCENARIO ROWS
   ──────────────────────────────────────────────────────────────── */
export function ScenarioRows({ items }: { items: ServiceScenario[] }) {
  return (
    <div className="divide-y divide-line border-t border-line">
      {items.map((item, i) => (
        <article
          key={item.title}
          className="grid grid-cols-12 gap-4 py-10 sm:gap-6 lg:gap-10 animate-fade-up"
          style={{ animationDelay: `${i * 100}ms` }}
        >
          <div className="col-span-12 lg:col-span-5">
            <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">
              Escenario {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="text-xl sm:text-2xl font-semibold leading-tight tracking-tight text-ink">
              {item.title}
            </h3>
          </div>

          <div className="col-span-12 lg:col-span-7">
            <p className="mb-4 text-base leading-relaxed text-soft">
              {item.description}
            </p>
            {item.note && (
              <p className="border-l border-line-strong pl-4 text-sm leading-relaxed text-mute">
                {item.note}
              </p>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

/* ────────────────────────────────────────────────────────────────
   PROCESS RAIL
   ──────────────────────────────────────────────────────────────── */
export function ProcessRail({ items }: { items: ServiceStep[] }) {
  return (
    <ol className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((step, i) => (
        <li
          key={step.step}
          className="border-t border-line pt-6 animate-fade-up"
          style={{ animationDelay: `${i * 100}ms` }}
        >
          <span className="flex h-10 w-10 items-center justify-center border border-line text-sm font-semibold tabular-nums text-ink">
            {step.step}
          </span>

          <h3 className="mt-5 text-lg font-semibold leading-tight tracking-tight text-ink">
            {step.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-soft">
            {step.description}
          </p>
        </li>
      ))}
    </ol>
  );
}

/* ────────────────────────────────────────────────────────────────
   DELIVERABLE SHEET
   ──────────────────────────────────────────────────────────────── */
export function DeliverableSheet({ items, footer }: { items: string[]; footer: string }) {
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-4">
        <div className="animate-fade-up">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">
            Lo que te llevas
          </p>
          <p className="max-w-sm text-base leading-relaxed text-soft">
            Todo lo de esta lista entra en el precio que se cierra antes de empezar. El mantenimiento se contrata aparte.
          </p>
        </div>
      </div>

      <div className="lg:col-span-8">
        <ul className="divide-y divide-line border-t border-b border-line">
          {items.map((item, i) => (
            <li
              key={item}
              className="flex items-baseline gap-4 py-4 animate-fade-up"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <span className="shrink-0 text-xs tabular-nums text-faint">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-[15px] leading-relaxed text-soft">
                {item}
              </span>
            </li>
          ))}
        </ul>
        <p
          className="mt-5 text-sm leading-relaxed text-mute animate-fade-up"
          style={{ animationDelay: `${items.length * 60}ms` }}
        >
          {footer}
        </p>
      </div>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────────
   INTEGRATION STRIP
   ──────────────────────────────────────────────────────────────── */
export function IntegrationStrip({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-x-2.5 gap-y-2">
      {items.map((item, i) => (
        <li
          key={item}
          className="border border-line bg-page px-2.5 py-1 text-xs sm:text-sm text-soft animate-fade-up"
          style={{ animationDelay: `${i * 40}ms` }}
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

/* ────────────────────────────────────────────────────────────────
   NUMBER PANEL
   ──────────────────────────────────────────────────────────────── */
export function NumberPanel({
  items,
}: {
  items: Array<{ value: string; unit: string; title: string; text: string }>;
}) {
  return (
    <div className="grid grid-cols-1 divide-y divide-line border border-line bg-surface lg:grid-cols-3 lg:divide-x lg:divide-y-0">
      {items.map((item, i) => (
        <div
          key={item.title}
          className="animate-fade-up p-6 sm:p-8 lg:p-6 xl:p-8"
          style={{ animationDelay: `${i * 80}ms` }}
        >
          <p className="flex flex-wrap items-baseline gap-x-2">
            <span className="whitespace-nowrap text-3xl font-semibold tracking-tight tabular-nums text-ink sm:text-4xl lg:text-3xl xl:text-4xl">
              {item.value}
            </span>
            <span className="text-lg font-medium text-brand">{item.unit}</span>
          </p>
          <h3 className="mt-4 text-base font-semibold tracking-tight text-ink">
            {item.title}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-mute">{item.text}</p>
        </div>
      ))}
    </div>
  );
}

/* ────────────────────────────────────────────────────────────────
   COMPARE TABLE — en móvil cada fila se apila, con su rótulo delante
   ──────────────────────────────────────────────────────────────── */
export function CompareTable({
  head,
  rows,
}: {
  head: readonly [string, string, string];
  rows: Array<{ name: string; note?: React.ReactNode; cells: readonly [string, string] }>;
}) {
  const label = "text-[11px] font-semibold uppercase tracking-[0.14em]";

  return (
    <table className="block w-full border border-line text-left md:table">
      <thead className="hidden bg-surface md:table-header-group">
        <tr>
          {head.map((h, i) => (
            <th key={h} scope="col" className={`w-1/3 px-5 py-3 ${label} ${i === 2 ? "text-brand" : "text-mute"}`}>
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="block divide-y divide-line md:table-row-group">
        {rows.map((row, i) => (
          <tr
            key={row.name}
            className="block animate-fade-up px-5 py-5 md:table-row"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <th scope="row" className="block text-base font-medium text-ink md:table-cell md:px-5 md:py-5 md:align-top md:text-sm">
              {row.name}
              {row.note}
            </th>
            {row.cells.map((cell, c) => (
              <td
                key={head[c + 1]}
                className={`mt-3 block text-sm leading-relaxed md:table-cell md:px-5 md:py-5 md:align-top ${
                  c === 0 ? "text-mute" : "text-soft md:bg-surface"
                }`}
              >
                <span className={`mb-1 block md:hidden ${label} ${c === 0 ? "text-mute" : "text-brand"}`}>
                  {head[c + 1]}
                </span>
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/* ────────────────────────────────────────────────────────────────
   CASE INLINE
   ──────────────────────────────────────────────────────────────── */
export function CaseInline({ ids }: { ids: string[] }) {
  const selected = caseStudies.filter((item) => ids.includes(item.id));
  if (!selected.length) return null;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
      {selected.map((item, i) => (
        <article
          key={item.id}
          className="border border-line bg-page p-7 sm:p-8 animate-fade-up"
          style={{ animationDelay: `${i * 100}ms` }}
        >
          <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">
            {item.client}
          </p>

          <h3 className="mb-3 text-lg sm:text-xl font-semibold leading-snug tracking-tight text-ink">
            {item.headline}
          </h3>

          <p className="mb-6 text-sm leading-relaxed text-soft">
            {item.challenge}
          </p>

          <div className="flex items-baseline gap-3 border-t border-line pt-5">
            <span className="text-3xl sm:text-4xl font-semibold tabular-nums tracking-tight text-ink">
              {item.metric}
            </span>
            <span className="text-xs leading-tight text-mute">
              {item.metricLabel}
            </span>
          </div>
        </article>
      ))}
    </div>
  );
}

/* ────────────────────────────────────────────────────────────────
   RELATED NAV
   ──────────────────────────────────────────────────────────────── */
export function RelatedNav({ slugs }: { slugs: ServiceSlug[] }) {
  const items = getServices().filter((s) => slugs.includes(s.slug));

  return (
    <div className="grid grid-cols-1 gap-px border border-line bg-line md:grid-cols-3">
      {items.map((s, i) => (
        <Link
          key={s.slug}
          href={s.href}
          className="group flex h-full flex-col bg-page p-6 transition-colors duration-200 hover:bg-surface sm:p-7 animate-fade-up"
          style={{ animationDelay: `${i * 100}ms` }}
        >
          <span className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">
            Sigue por
          </span>
          {/* h3, no h4: el bloque va precedido de un h2 y saltar a h4 rompe la jerarquía.
              Mismas clases, así que el aspecto no cambia. */}
          <h3 className="mb-3 text-base sm:text-lg font-semibold leading-snug tracking-tight text-ink transition-colors duration-200 group-hover:text-brand">
            {s.shortTitle}
          </h3>
          <p className="flex-1 text-sm leading-relaxed text-soft">
            {s.cardSummary}
          </p>
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-ink">
            <span className="border-b border-line-strong transition-colors duration-200 group-hover:border-brand group-hover:text-brand">
              Ver servicio
            </span>
            <svg
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
              aria-hidden
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </span>
        </Link>
      ))}
    </div>
  );
}

/* ────────────────────────────────────────────────────────────────
   EDITORIAL FINAL CTA
   ──────────────────────────────────────────────────────────────── */
export function EditorialFinalCta({
  kicker,
  title,
  body,
  local,
  secondaryHref,
  secondaryLabel,
}: {
  kicker: string;
  title: string;
  body: string;
  /** Lo que cambia para una empresa de Sevilla, con el enlace a su página. Solo donde no hay ya un apartado que lo cuente. */
  local?: string;
  secondaryHref: string;
  secondaryLabel: string;
}) {
  return (
    <div className="grid grid-cols-12 gap-6 border-t border-line py-16 sm:py-20 lg:gap-10 animate-fade-up">
      <div className="col-span-12 lg:col-span-7">
        <p className="section-tag">{kicker}</p>

        <h2 className="text-h2 mt-5">{title}</h2>

        <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-soft">
          {body}
        </p>

        {local && (
          <div className="mt-8 max-w-2xl border-l border-line-strong pl-4 text-sm leading-relaxed text-mute">
            <p>{local}</p>
            <Link href="/area/sevilla" className="xp-link mt-2">
              Software a medida en Sevilla
            </Link>
          </div>
        )}
      </div>

      <div className="col-span-12 lg:col-span-5 lg:flex lg:items-end lg:justify-end">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
          <Button as="a" href="/#contacto" variant="primary">
            {HERO.cta}
          </Button>
          <Link href={secondaryHref} className="xp-link">
            {secondaryLabel}
          </Link>
        </div>
      </div>
    </div>
  );
}
