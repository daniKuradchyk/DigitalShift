/**
 * SoftwareBlocks — bloques exclusivos para /servicios/software-a-medida.
 * Tema visual: arquitectura como narrativa. Diagrama de capas y código.
 * Server Components.
 */

const LABEL = "text-[11px] font-semibold uppercase tracking-[0.14em] text-mute";

/* ────────────────────────────────────────────────────────────────
   ARCHITECTURE LAYERS — las tres capas de la figura de portada
   ──────────────────────────────────────────────────────────────── */
export function SoftwareArchitecture() {
  const layers: Array<{
    label: string;
    title: string;
    items: string[];
    accent?: boolean;
  }> = [
    {
      label: "Capa 03",
      title: "Pantallas",
      items: ["Una vista por rol", "Acciones rápidas"],
    },
    {
      label: "Capa 02",
      title: "Reglas de negocio",
      items: ["Estados y pasos", "Aprobaciones", "Acceso y permisos", "Historial de cambios", "Conexión con otros programas"],
      accent: true,
    },
    {
      label: "Capa 01",
      title: "Datos",
      items: ["Datos validados al entrar", "Cambios con versión", "Copias de seguridad"],
    },
  ];

  return (
    <div className="divide-y divide-line border border-line">
      {layers.map((L, i) => (
        <div
          key={L.label}
          className={`grid animate-fade-up grid-cols-12 ${L.accent ? "bg-surface" : "bg-page"}`}
          style={{ animationDelay: `${i * 70}ms` }}
        >
          <div className="col-span-12 flex items-baseline gap-4 px-5 pt-5 sm:col-span-6 sm:py-6 sm:pr-6">
            <span
              className={`w-[4.5rem] shrink-0 text-[11px] font-semibold uppercase tracking-[0.14em] ${
                L.accent ? "text-brand" : "text-mute"
              }`}
            >
              {L.label}
            </span>
            <p className="text-base font-semibold tracking-tight text-ink sm:text-lg">
              {L.title}
            </p>
          </div>

          <div className="col-span-12 px-5 pb-5 pt-4 sm:col-span-6 sm:border-l sm:border-line sm:py-6 sm:pl-6">
            <ul className="flex flex-wrap gap-x-2.5 gap-y-2">
              {L.items.map((it) => (
                <li
                  key={it}
                  className="border border-line bg-page px-2.5 py-1 text-xs text-soft"
                >
                  {it}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ────────────────────────────────────────────────────────────────
   CODE EXAMPLE — el ciclo de un expediente, como ejemplo
   ──────────────────────────────────────────────────────────────── */
export function SoftwareCodeExample() {
  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="animate-fade-up lg:col-span-5">
        <p className={LABEL}>Ejemplo</p>
        <h3 className="mt-4 text-xl font-semibold leading-tight tracking-tight text-ink sm:text-2xl">
          Un expediente no puede saltarse pasos.
        </h3>
        <p className="mt-4 text-base leading-relaxed text-soft">
          Aquí se lee a qué estado puede pasar cada expediente y quién lo aprueba.
          Si mañana cambia el proceso, se cambia esa línea. Queda registrado quién
          la cambió y cuándo.
        </p>
      </div>

      <div className="animate-fade-up delay-100 lg:col-span-7">
        <pre className="overflow-x-auto border border-line bg-surface p-5 font-mono text-[12px] leading-[1.7] text-soft sm:p-6 sm:text-[13px]">
{`// dominio/expediente.ts
export const transiciones = {
  borrador:      ['en_revision'],
  en_revision:   ['aprobado', 'devuelto'],
  devuelto:      ['en_revision', 'archivado'],
  aprobado:      ['firmado', 'archivado'],
  firmado:       ['archivado'],
  archivado:     [],  // estado final
} as const

export const puedeAprobar = (rol: Rol) =>
  rol === 'responsable' || rol === 'direccion'`}
        </pre>
      </div>
    </div>
  );
}
