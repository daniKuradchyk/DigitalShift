/**
 * CrmBlocks — bloques exclusivos para /servicios/crm-intranet-a-medida.
 * Tema visual: sistema de entidades. Modelo de datos, matriz de roles,
 * panel de trabajo. Server Components.
 */

const LABEL = "text-[11px] font-semibold uppercase tracking-[0.14em] text-mute";

/* ────────────────────────────────────────────────────────────────
   ENTITY MODEL — diagrama de entidades + relaciones
   ──────────────────────────────────────────────────────────────── */
export function CrmEntityModel() {
  return (
    <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="animate-fade-up lg:col-span-4">
        <p className={LABEL}>Ejemplo</p>
        <h3 className="mt-4 text-xl font-semibold leading-tight tracking-tight text-ink sm:text-2xl">
          Seis fichas y cómo se relacionan.
        </h3>
        <p className="mt-4 text-base leading-relaxed text-soft">
          Una cuenta tiene contactos, una oportunidad tiene actividades y un
          expediente tiene documentos. En tu empresa serán otras fichas, con sus
          estados y sus permisos.
        </p>
      </div>

      <div className="animate-fade-up delay-100 lg:col-span-8">
        <div className="border border-line bg-surface p-5 sm:p-6">
          <div className="grid grid-cols-1 items-stretch gap-3 sm:grid-cols-[1fr_5rem_1fr] sm:gap-2">
            <EntityBox name="Cuenta" props={["nombre", "sector", "estado", "responsable"]} />
            <Connector />
            <EntityBox name="Contacto" props={["nombre", "cargo", "correo", "teléfono"]} />
          </div>

          <div className="mt-3 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-[1fr_5rem_1fr] sm:gap-2">
            <EntityBox name="Oportunidad" props={["fase", "importe", "cierre", "responsable"]} accent />
            <Connector />
            <EntityBox name="Actividad" props={["tipo", "fecha", "resultado", "responsable"]} />
          </div>

          <div className="mt-3 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-[1fr_5rem_1fr] sm:gap-2">
            <EntityBox name="Expediente" props={["número", "estado", "vence", "responsable"]} />
            <Connector />
            <EntityBox name="Documento" props={["tipo", "versión", "fecha", "firma"]} />
          </div>

          <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-line pt-4 text-[10px] uppercase tracking-[0.16em]">
            <span className="font-semibold text-mute">Historial</span>
            <span className="text-brand">quién cambió qué, y cuándo</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function EntityBox({
  name,
  props,
  accent = false,
}: {
  name: string;
  props: string[];
  accent?: boolean;
}) {
  return (
    <div className={`border bg-page p-3 ${accent ? "border-brand" : "border-line"}`}>
      <div
        className={`border-b pb-2 text-xs font-semibold ${
          accent ? "border-brand/30 text-brand" : "border-line text-ink"
        }`}
      >
        {name}
      </div>
      <ul className="mt-2 space-y-1 text-[11px] text-mute">
        {props.map((p) => <li key={p}>{p}</li>)}
      </ul>
    </div>
  );
}

function Connector() {
  return (
    <div className="hidden flex-col items-center justify-center gap-1.5 sm:flex">
      <span aria-hidden className="h-px w-full bg-line-strong" />
      <span className="text-[10px] uppercase tracking-[0.14em] text-mute">
        tiene
      </span>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────────
   ROLES MATRIX — reparto de permisos de ejemplo
   ──────────────────────────────────────────────────────────────── */
export function CrmRolesMatrix() {
  const cols = ["Ver lo suyo", "Ver el equipo", "Editar", "Aprobar", "Borrar", "Ver historial", "Exportar"];
  const rows: Array<{ rol: string; perms: number[]; note?: string }> = [
    { rol: "Cliente externo", perms: [1, 0, 0, 0, 0, 0, 0], note: "Solo sus datos" },
    { rol: "Comercial", perms: [1, 0, 1, 0, 0, 0, 0] },
    { rol: "Responsable comercial", perms: [1, 1, 1, 1, 0, 1, 1] },
    { rol: "Operaciones", perms: [1, 1, 1, 0, 0, 1, 1] },
    { rol: "Dirección", perms: [1, 1, 1, 1, 0, 1, 1] },
    { rol: "Administrador", perms: [1, 1, 1, 1, 1, 1, 1] },
  ];

  return (
    <>
      <div className="overflow-x-auto border border-line">
        <table className="w-full text-[13px]" style={{ minWidth: "640px" }}>
          <thead>
            <tr className="border-b border-line bg-surface">
              <th className={`px-4 py-3 text-left ${LABEL}`}>Rol</th>
              {cols.map((c) => (
                <th
                  key={c}
                  className="px-2 py-3 text-center text-[10px] font-semibold uppercase tracking-[0.12em] text-mute"
                >
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((r, ri) => (
              <tr
                key={r.rol}
                className="animate-fade-up"
                style={{ animationDelay: `${ri * 60}ms` }}
              >
                <td className="px-4 py-3.5">
                  <div className="font-medium text-ink">{r.rol}</div>
                  {r.note && (
                    <div className="mt-0.5 text-[11px] text-mute">{r.note}</div>
                  )}
                </td>
                {r.perms.map((p, ci) => (
                  <td key={ci} className="px-2 py-3.5 text-center">
                    <span
                      className={`inline-block h-2.5 w-2.5 rounded-full ${
                        p ? "bg-brand" : "border border-line-strong"
                      }`}
                      role="img"
                      aria-label={p ? "Sí" : "No"}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-mute sm:hidden">
        Desliza la tabla para ver los siete permisos.
      </p>
    </>
  );
}

/* ────────────────────────────────────────────────────────────────
   PANEL MOCKUP — el panel de ventas, con datos inventados
   ──────────────────────────────────────────────────────────────── */
export function CrmPanelMockup() {
  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="animate-fade-up lg:col-span-5">
        <p className={LABEL}>Ejemplo</p>
        <h3 className="mt-4 text-xl font-semibold leading-tight tracking-tight text-ink sm:text-2xl">
          El panel de quien dirige ventas.
        </h3>
        <p className="mt-4 text-base leading-relaxed text-soft">
          Quien vende ve sus oportunidades. Quien dirige ve las de su equipo.
          Operaciones ve la cola por estado. Dirección ve los indicadores.
        </p>
      </div>

      <div className="animate-fade-up delay-100 lg:col-span-7">
        <div className="border border-line bg-page">
          <div className="border-b border-line bg-surface px-5 py-3">
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-mute">
              Panel de ventas · datos inventados
            </span>
          </div>

          <div className="space-y-5 p-5">
            <div className="grid grid-cols-1 divide-y divide-line border border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <KPI label="En curso" value="248.000 €" />
              <KPI label="Cerrado este mes" value="42.000 €" />
              <KPI label="Tasa de cierre" value="28 %" accent />
            </div>

            <div className="border border-line">
              <div className="border-b border-line bg-surface px-4 py-2.5">
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-mute">
                  Lo que vence esta semana
                </span>
              </div>
              <ul className="divide-y divide-line">
                <Row name="Cliente A · propuesta" state="en 3 días" />
                <Row name="Cliente B · pendiente de firma" state="mañana" warn />
                <Row name="Cliente C · primera reunión" state="en 5 días" />
                <Row name="Cliente D · cierre" state="hoy" warn />
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function KPI({ label, value, accent = false }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className={`px-4 py-3 ${accent ? "bg-surface" : "bg-page"}`}>
      <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-mute">
        {label}
      </div>
      <div
        className={`mt-1 text-lg font-semibold tabular-nums ${
          accent ? "text-brand" : "text-ink"
        }`}
      >
        {value}
      </div>
    </div>
  );
}

function Row({ name, state, warn = false }: { name: string; state: string; warn?: boolean }) {
  return (
    <li className="flex items-center justify-between gap-3 px-4 py-2.5">
      <span className="text-[13px] text-soft">{name}</span>
      <span
        className={`shrink-0 border px-2 py-0.5 text-[11px] ${
          warn ? "border-brand text-brand" : "border-line text-mute"
        }`}
      >
        {state}
      </span>
    </li>
  );
}

/* ────────────────────────────────────────────────────────────────
   ADOPTION GOTCHAS — qué hace que el sistema se use o no
   ──────────────────────────────────────────────────────────────── */
export function CrmAdoptionGotchas() {
  const items: Array<{ k: string; v: string }> = [
    {
      k: "Diseñarlo con quien lo va a usar",
      v: "Las fichas, los estados y los pasos se validan con el equipo antes de programar.",
    },
    {
      k: "Que cada persona vea lo suyo",
      v: "Los permisos se deciden rol por rol. Con menos campos en pantalla hay menos dudas.",
    },
    {
      k: "Que cada estado sirva para algo",
      v: "Un estado existe si cambia lo que toca hacer después. Si no cambia nada, sobra.",
    },
    {
      k: "Que buscar sea rápido",
      v: "Es lo que más se hace cada día. La búsqueda y los filtros entran en la primera fase.",
    },
    {
      k: "Traer los datos antiguos",
      v: "Si el histórico se queda en un Excel, el equipo vuelve al Excel. Por eso lo pasamos al sistema nuevo, revisado y sin duplicados.",
    },
    {
      k: "Una formación corta por rol",
      v: "Con el trabajo real delante. Un manual de 80 páginas no lo lee nadie.",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-px border border-line bg-line md:grid-cols-2">
      {items.map((it, i) => (
        <div
          key={it.k}
          className="animate-fade-up bg-page p-6 sm:p-7"
          style={{ animationDelay: `${i * 60}ms` }}
        >
          <p className="text-base font-semibold tracking-tight text-ink">{it.k}</p>
          <p className="mt-2 text-sm leading-relaxed text-soft">{it.v}</p>
        </div>
      ))}
    </div>
  );
}
