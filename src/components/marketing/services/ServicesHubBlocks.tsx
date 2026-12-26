import Link from "next/link";
import { priceRange, weeksRange } from "@/content/prices";
import { getService, type ServiceSlug, type ServiceStep } from "@/content/services";

/**
 * ServicesHubBlocks — bloques únicos para /servicios.
 * Server Components.
 */

const LABEL = "text-[11px] font-semibold uppercase tracking-[0.14em] text-mute";

/* ────────────────────────────────────────────────────────────────
   SERVICE COMPARISON MATRIX — 4 servicios lado a lado
   ──────────────────────────────────────────────────────────────── */

type Signature = {
  slug: ServiceSlug;
  signature: string;
  yes: string;
  no: string;
};

const SIGNATURES: Signature[] = [
  {
    slug: "software-a-medida",
    signature: "Un programa propio",
    yes: "Un proceso importante no cabe en ningún programa ya hecho.",
    no: "Uno ya hecho cubre el 90 % de lo que necesitas.",
  },
  {
    slug: "web-a-medida",
    signature: "Rápida y fácil de ampliar",
    yes: "La web es parte de cómo vendes.",
    no: "Solo necesitas una página temporal.",
  },
  {
    slug: "automatizacion-integraciones",
    signature: "Los programas que ya usas, conectados",
    yes: "El mismo dato se copia a mano de un programa a otro.",
    no: "Es un solo flujo sencillo: te basta con una herramienta como Make.",
  },
  {
    slug: "crm-intranet-a-medida",
    signature: "Tus fases, tus permisos y tus reglas",
    yes: "El equipo trabaja con notas y Excel, fuera del CRM.",
    no: "Un CRM ya hecho, bien configurado, te basta.",
  },
];

export function ServicesComparison() {
  return (
    <div className="grid grid-cols-1 gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
      {SIGNATURES.map((sig, i) => {
        const s = getService(sig.slug);
        return (
          <Link
            key={sig.slug}
            href={s.href}
            className="group flex animate-fade-up flex-col bg-page p-6 transition-colors duration-200 hover:bg-surface sm:p-7"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <span className="text-2xl font-light leading-none tabular-nums tracking-tight text-faint">
              {String(i + 1).padStart(2, "0")}
            </span>

            <h3 className="mt-4 text-lg font-semibold leading-tight tracking-tight text-ink transition-colors duration-200 group-hover:text-brand sm:text-xl">
              {s.shortTitle}
            </h3>
            <p className="mt-2 text-sm text-mute">{sig.signature}</p>

            <dl className="mt-6 flex-1 space-y-4 text-[13px]">
              <div>
                <dt className={LABEL}>Cuándo sí</dt>
                <dd className="mt-1 leading-relaxed text-soft">{sig.yes}</dd>
              </div>
              <div>
                <dt className={LABEL}>Cuándo no</dt>
                <dd className="mt-1 leading-relaxed text-mute">{sig.no}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-3 border-t border-line pt-4">
                <dt className={LABEL}>{sig.slug === "software-a-medida" ? "1.er módulo" : "Precio"}</dt>
                <dd className="whitespace-nowrap text-sm font-semibold text-ink">{priceRange(sig.slug)}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <dt className={LABEL}>1.ª entrega</dt>
                <dd className="text-sm font-semibold text-ink">{weeksRange(sig.slug)}</dd>
              </div>
            </dl>

            <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-ink">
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
        );
      })}
    </div>
  );
}

/* ────────────────────────────────────────────────────────────────
   TRIAGE — diagnóstico por síntoma → servicio recomendado
   ──────────────────────────────────────────────────────────────── */

export function ServicesTriage() {
  const rows: Array<{ symptom: string; means: string; slug: ServiceSlug }> = [
    {
      symptom: "El mismo dato entra a mano en dos sitios.",
      means: "Tus programas no se hablan.",
      slug: "automatizacion-integraciones",
    },
    {
      symptom: "Hay Excel, notas en el chat y reglas que solo conoce una persona.",
      means: "La operativa no vive en ningún sistema.",
      slug: "crm-intranet-a-medida",
    },
    {
      symptom: "Pagas licencias y sigues trabajando con Excel.",
      means: "El programa te obliga a trabajar a su manera.",
      slug: "software-a-medida",
    },
    {
      symptom: "Tus clientes llaman para saber cómo va lo suyo.",
      means: "Falta un portal donde lo vean ellos.",
      slug: "software-a-medida",
    },
    {
      symptom: "La web es lenta, antigua o no aparece en Google.",
      means: "La web ya no ayuda a vender.",
      slug: "web-a-medida",
    },
    {
      symptom: "El equipo clasifica correos o documentos uno a uno.",
      means: "Hay repetición que se puede automatizar.",
      slug: "automatizacion-integraciones",
    },
  ];

  return (
    <div className="border border-line">
      <div className="hidden border-b border-line bg-surface md:grid md:grid-cols-12">
        <div className="col-span-5 px-5 py-3">
          <span className={LABEL}>Si te pasa esto</span>
        </div>
        <div className="col-span-4 px-5 py-3">
          <span className={LABEL}>Suele indicar</span>
        </div>
        <div className="col-span-3 px-5 py-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">
            Servicio
          </span>
        </div>
      </div>

      <ul className="divide-y divide-line">
        {rows.map((r, i) => (
          <li
            key={r.symptom}
            className="grid animate-fade-up grid-cols-1 gap-2 px-5 py-5 md:grid-cols-12 md:gap-0 md:px-0 md:py-0"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <div className="md:col-span-5 md:px-5 md:py-5">
              <span className="text-sm font-medium text-ink">{r.symptom}</span>
            </div>
            <div className="md:col-span-4 md:px-5 md:py-5">
              <span className="text-sm leading-relaxed text-mute">{r.means}</span>
            </div>
            <div className="md:col-span-3 md:bg-surface md:px-5 md:py-5">
              <Link
                href={getService(r.slug).href}
                className="group inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-brand"
              >
                <span className="border-b border-line-strong transition-colors group-hover:border-brand">
                  {getService(r.slug).shortTitle}
                </span>
                <svg
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                  aria-hidden
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────────
   FIT PANELS (server side)
   ──────────────────────────────────────────────────────────────── */
export function HubFitPanels({ yes, no }: { yes: string[]; no: string[] }) {
  return (
    <div className="grid grid-cols-1 gap-px border border-line bg-line md:grid-cols-2">
      <div className="animate-fade-up bg-page p-6 sm:p-8">
        <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">
          <span aria-hidden className="inline-block h-px w-3 bg-brand" />
          Cuándo encajamos
        </div>
        <ul className="mt-5 divide-y divide-line">
          {yes.map((it) => (
            <li
              key={it}
              className="py-3 text-[15px] leading-relaxed text-soft first:pt-0 last:pb-0 sm:text-base"
            >
              {it}
            </li>
          ))}
        </ul>
      </div>

      <div className="animate-fade-up bg-surface p-6 delay-100 sm:p-8">
        <div className={`flex items-center gap-2 ${LABEL}`}>
          <span aria-hidden className="inline-block h-px w-3 bg-line-strong" />
          Cuándo no
        </div>
        <ul className="mt-5 divide-y divide-line">
          {no.map((it) => (
            <li
              key={it}
              className="py-3 text-[15px] leading-relaxed text-mute first:pt-0 last:pb-0 sm:text-base"
            >
              {it}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────────
   PROCESS TIMELINE — version server
   ──────────────────────────────────────────────────────────────── */
export function HubProcessTimeline({ items }: { items: ServiceStep[] }) {
  return (
    <ol className="grid grid-cols-1 divide-y divide-line border-y border-line lg:grid-cols-4 lg:divide-x lg:divide-y-0">
      {items.map((step, i) => (
        <li
          key={step.step}
          className="animate-fade-up py-8 lg:px-8 lg:first:pl-0 lg:last:pr-0"
          style={{ animationDelay: `${i * 80}ms` }}
        >
          <span className="text-2xl font-light leading-none tabular-nums tracking-tight text-faint lg:text-3xl">
            {step.step}
          </span>
          <h3 className="mt-5 text-lg font-semibold tracking-tight text-ink sm:text-xl">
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
