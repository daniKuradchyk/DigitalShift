/**
 * AutomationBlocks — bloques exclusivos para /servicios/automatizacion-integraciones.
 * Tema visual: flujo visible. Qué deja hacer cada programa, antes y después, y cuentas de ejemplo.
 * Server Components.
 */
import { CompareTable } from "@/components/marketing/editorial/EditorialBlocks";

const LABEL = "text-[11px] font-semibold uppercase tracking-[0.14em] text-mute";

/* ────────────────────────────────────────────────────────────────
   PROGRAMS — qué deja leer y escribir cada uno, según su fabricante
   ──────────────────────────────────────────────────────────────── */
const PROGRAMS: Array<{ name: string; data: string; plan: string; docs: Array<{ label: string; href: string }> }> = [
  {
    name: "Holded",
    data: "Consulta, crea, actualiza y borra datos de ventas, inventario, contabilidad, contactos y proyectos.",
    plan: "En todos los planes de pago, con un máximo de llamadas al mes. El gratuito no la incluye.",
    docs: [{ label: "Ayuda de Holded", href: "https://help.holded.com/es/articles/6896051-como-generar-y-usar-la-api-de-holded" }],
  },
  {
    name: "A3 (a3ERP)",
    data: "Crea, lee y actualiza clientes, proveedores, artículos, stock, pedidos, albaranes, facturas, cobros y pagos.",
    plan: "Con el Integrador API ERP de Wolters Kluwer. El precio hay que pedírselo.",
    docs: [{ label: "Página de Wolters Kluwer", href: "https://www.wolterskluwer.com/es-es/solutions/a3erp/link-api" }],
  },
  {
    name: "Odoo",
    data: "Consulta y actualiza los datos guardados en Odoo, y usa muchas de sus funciones.",
    plan: "Solo en el plan Custom. Ni One App Free ni Standard la incluyen.",
    docs: [{ label: "Documentación de Odoo", href: "https://www.odoo.com/documentation/19.0/developer/reference/external_api.html" }],
  },
  {
    name: "SAP",
    data: "Depende del producto: cada uno tiene sus API, y SAP las publica en un catálogo.",
    plan: "Hay que mirarlo con el producto que tengas instalado.",
    docs: [{ label: "Catálogo de SAP", href: "https://api.sap.com/" }],
  },
  {
    name: "HubSpot",
    data: "Crea, lee y actualiza contactos, empresas, negocios y productos.",
    plan: "En todos los planes, también en el gratuito, con un máximo de llamadas al día.",
    docs: [
      { label: "Documentación de HubSpot", href: "https://developers.hubspot.com/docs/api-reference/latest/crm/understanding-the-crm" },
      { label: "Límites por plan", href: "https://developers.hubspot.com/docs/developer-tooling/platform/usage-guidelines" },
    ],
  },
  {
    name: "Salesforce",
    data: "Crea, lee, actualiza y borra los registros de tu cuenta.",
    plan: "Incluida en Core, Avanzado y Max (antes, Enterprise y Unlimited). En el Paquete Pro se paga aparte. La gratuita y la Starter no la traen.",
    docs: [
      { label: "Documentación de Salesforce", href: "https://help.salesforce.com/s/articleView?id=platform.integrate_what_is_api.htm&type=5" },
      { label: "Planes y funciones", href: "https://www.salesforce.com/es/sales/pricing/" },
    ],
  },
];

export function AutomationPrograms() {
  return (
    <CompareTable
      head={["Programa", "Qué deja hacer su API", "Con qué plan viene"]}
      rows={PROGRAMS.map((p) => ({
        name: p.name,
        note: (
          <span className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-xs font-normal text-mute">
            {p.docs.map((d) => (
              <a
                key={d.href}
                href={d.href}
                rel="noopener"
                className="border-b border-line-strong transition-colors hover:border-brand"
              >
                {d.label}
              </a>
            ))}
          </span>
        ),
        cells: [p.data, p.plan],
      }))}
    />
  );
}

/* ────────────────────────────────────────────────────────────────
   BEFORE / AFTER — el mismo contacto, a mano y conectado
   ──────────────────────────────────────────────────────────────── */
export function AutomationBeforeAfter() {
  const before = [
    { step: "El formulario llega a un correo compartido", note: "Alguien lo lee cuando puede" },
    { step: "Se copia a una hoja de cálculo", note: "Con suerte, el mismo día" },
    { step: "Se crea el contacto en el CRM", note: "Aquí se cuela el error de tecleo" },
    { step: "Se avisa a quien vende", note: "A veces se olvida" },
    { step: "Se escribe el correo de bienvenida" },
  ];

  const after = [
    { step: "El formulario entra directo en el CRM", note: "Se revisa que no falte ningún dato" },
    { step: "El contacto se crea o se actualiza", note: "Sin duplicados" },
    { step: "Se asigna a quien toca", note: "Con tu regla: zona, servicio o turno" },
    { step: "Sale el correo de bienvenida", note: "Si falla, se reintenta y avisa" },
    { step: "Todo queda registrado" },
  ];

  return (
    <div className="grid grid-cols-1 gap-px border border-line bg-line lg:grid-cols-2">
      {/* ANTES */}
      <div className="animate-fade-up bg-page p-6 sm:p-8">
        <p className={LABEL}>A mano</p>

        <div className="mt-6 space-y-3">
          {before.map((b) => (
            <div key={b.step}>
              <div className="flex items-center gap-3">
                <span aria-hidden className="h-1.5 w-1.5 shrink-0 bg-line-strong" />
                <span className="text-[13px] leading-relaxed text-soft sm:text-sm">
                  {b.step}
                </span>
              </div>
              {b.note && (
                <p className="mt-2 pl-[1.125rem] text-xs italic text-mute">
                  <span aria-hidden>↓ </span>
                  {b.note}
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 flex items-baseline gap-3 border-t border-line pt-6">
          <span className="whitespace-nowrap text-3xl font-semibold tabular-nums tracking-tight text-mute">
            5 pasos
          </span>
          <span className="text-xs text-mute">a mano, por cada contacto</span>
        </div>
      </div>

      {/* DESPUÉS */}
      <div className="animate-fade-up bg-surface p-6 delay-100 sm:p-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">
          Conectado
        </p>

        <div className="mt-6 space-y-3">
          {after.map((a) => (
            <div key={a.step}>
              <div className="flex items-center gap-3">
                <span aria-hidden className="h-1.5 w-1.5 shrink-0 bg-brand" />
                <span className="text-[13px] leading-relaxed text-soft sm:text-sm">
                  {a.step}
                </span>
              </div>
              {a.note && (
                <p className="mt-2 pl-[1.125rem] text-xs italic text-mute">
                  <span aria-hidden>↓ </span>
                  {a.note}
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 flex items-baseline gap-3 border-t border-line pt-6">
          <span className="whitespace-nowrap text-3xl font-semibold tabular-nums tracking-tight text-ink">
            0 pasos
          </span>
          <span className="text-xs text-mute">a mano, con avisos si algo falla</span>
        </div>
      </div>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────────
   EXAMPLE SUMS — cuentas de ejemplo, a cuatro semanas por mes
   ──────────────────────────────────────────────────────────────── */
export function AutomationRoiPanel() {
  const items = [
    { task: "Pasar datos entre el CRM y el ERP", manual: "8 h a la semana", after: "0 h", saving: 32 },
    { task: "Conciliar los pagos", manual: "6 h a la semana", after: "0,5 h a la semana", saving: 22 },
    { task: "Preparar los informes", manual: "4 h a la semana", after: "0 h", saving: 16 },
    { task: "Dar de alta a un cliente", manual: "2 h por cliente", after: "5 min por cliente", saving: null },
  ];
  const total = items.reduce((sum, it) => sum + (it.saving ?? 0), 0);

  return (
    <div className="border border-line">
      <div className="grid grid-cols-12 border-b border-line bg-surface">
        <div className="col-span-12 px-4 py-3 sm:col-span-5 sm:px-5">
          <span className={LABEL}>Tarea</span>
        </div>
        <div className="col-span-4 px-4 py-3 sm:col-span-2 sm:px-5">
          <span className={LABEL}>A mano</span>
        </div>
        <div className="col-span-4 px-4 py-3 sm:col-span-2 sm:px-5">
          <span className={LABEL}>Después</span>
        </div>
        <div className="col-span-4 px-4 py-3 sm:col-span-3 sm:px-5">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">
            Ahorro
          </span>
        </div>
      </div>

      <ul className="divide-y divide-line">
        {items.map((it, i) => (
          <li
            key={it.task}
            className="grid animate-fade-up grid-cols-12"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <div className="col-span-12 px-4 pt-4 sm:col-span-5 sm:px-5 sm:py-5">
              <span className="text-sm font-medium text-ink">{it.task}</span>
            </div>
            <div className="col-span-4 px-4 py-4 sm:col-span-2 sm:px-5 sm:py-5">
              <span className="text-[13px] tabular-nums text-mute sm:text-sm">
                {it.manual}
              </span>
            </div>
            <div className="col-span-4 px-4 py-4 sm:col-span-2 sm:px-5 sm:py-5">
              <span className="text-[13px] tabular-nums text-soft sm:text-sm">
                {it.after}
              </span>
            </div>
            <div className="col-span-4 px-4 py-4 sm:col-span-3 sm:bg-surface sm:px-5 sm:py-5">
              <span className="text-[13px] font-semibold tabular-nums text-ink sm:text-sm">
                {it.saving ? `${it.saving} h al mes` : "Según las altas"}
              </span>
            </div>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 border-t border-line bg-surface px-4 py-4 sm:px-5">
        <span className={LABEL}>Suma del ejemplo</span>
        <span className="text-lg font-semibold tabular-nums tracking-tight text-ink">
          {total} h al mes
        </span>
      </div>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────────
   AI WHEN / WHEN-NOT
   ──────────────────────────────────────────────────────────────── */
export function AutomationAiHonestStance() {
  const yes = [
    {
      title: "Clasificar en cantidad",
      desc: "Correos, incidencias o documentos por tipo. Se mide el acierto con tus documentos antes de ponerlo en marcha.",
    },
    {
      title: "Sacar datos de documentos",
      desc: "Facturas en PDF, contratos o formularios escaneados. Lo que extrae se comprueba con tus reglas.",
    },
    {
      title: "Resumir",
      desc: "Actas, conversaciones largas o casos de soporte, siempre con el mismo esquema.",
    },
    {
      title: "Consultar tu documentación",
      desc: "Un asistente que responde a partir de los documentos de tu empresa.",
    },
  ];
  const no = [
    {
      title: "Reglas claras",
      desc: "Si a cada caso le toca siempre lo mismo, basta una regla. Es más barata y no varía.",
    },
    {
      title: "Datos que no admiten error",
      desc: "Pagos, contabilidad o cumplimiento legal. La IA se equivoca a veces, y ahí decide una persona o una regla.",
    },
    {
      title: "Poco volumen",
      desc: "Con diez documentos al mes, el ahorro no paga el montaje.",
    },
    {
      title: "Quedar bien",
      desc: "Decir que la empresa usa IA no arregla ningún proceso.",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-px border border-line bg-line lg:grid-cols-2">
      <div className="animate-fade-up bg-page p-6 sm:p-8">
        <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">
          <span aria-hidden className="inline-block h-px w-3 bg-brand" />
          Sí encaja
        </div>
        <ul className="mt-5 divide-y divide-line">
          {yes.map((it) => (
            <li key={it.title} className="py-4 first:pt-0 last:pb-0">
              <p className="text-base font-semibold tracking-tight text-ink">
                {it.title}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-soft">{it.desc}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="animate-fade-up bg-surface p-6 delay-100 sm:p-8">
        <div className={`flex items-center gap-2 ${LABEL}`}>
          <span aria-hidden className="inline-block h-px w-3 bg-line-strong" />
          Mejor no
        </div>
        <ul className="mt-5 divide-y divide-line">
          {no.map((it) => (
            <li key={it.title} className="py-4 first:pt-0 last:pb-0">
              <p className="text-base font-semibold tracking-tight text-ink">
                {it.title}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-mute">{it.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
