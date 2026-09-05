import Container from "@/components/common/Container";
import PrincipleMark, { type PrincipleMarkKind } from "@/components/marketing/PrincipleMark";

const PRINCIPLES: Array<{
  mark: PrincipleMarkKind;
  title: string;
  description: string;
}> = [
  {
    mark: "stack",
    title: "Stack estable",
    description: "Next.js, TypeScript, PostgreSQL. Tecnología probada que no caduca en 6 meses.",
  },
  {
    mark: "control",
    title: "Criterio de producción",
    description: "CI/CD, tests, monitoring. Lo que entregamos funciona en real, no solo en demo.",
  },
  {
    mark: "propiedad",
    title: "Sin dependencia",
    description: "El código es tuyo. Repositorio, documentación y autonomía desde el día uno.",
  },
  {
    mark: "modulos",
    title: "Base mantenible",
    description: "Código limpio y documentado que tu equipo (o cualquier otro) puede mantener.",
  },
];

export default function TrustStrip() {
  return (
    <section
      aria-labelledby="trust-title"
      className="border-y border-[#E4E6EA] bg-white py-20 sm:py-24 md:py-28"
    >
      <Container>
        {/* ── Header ── */}
        <div className="mb-10 grid grid-cols-12 gap-6 sm:mb-14 sm:gap-8 lg:mb-16 lg:gap-12">
          <div className="col-span-12 lg:col-span-7">
            <div className="animate-fade-up">
              <p className="section-tag mb-5 sm:mb-6">Principios</p>
            </div>

            <h2 id="trust-title" className="text-h2 animate-fade-up delay-100">
              Criterio de producción. Sin atajos.
            </h2>
          </div>

          <div className="col-span-12 lg:col-span-5 lg:pt-2 animate-fade-up delay-200">
            <p className="max-w-2xl text-[15px] sm:text-base lg:text-lg leading-relaxed text-[#3D4046]">
              Cuatro reglas que no negociamos. Valen igual para una integración de
              tres semanas que para una plataforma de un año — y son las que
              decidimos antes de escribir la primera línea de código.
            </p>
          </div>
        </div>

        {/* ── Principios ── */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {PRINCIPLES.map((p, i) => (
            <div
              key={p.title}
              className="flex flex-col border border-[#E4E6EA] bg-[#F5F6F8] p-7 sm:p-8 animate-fade-up"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              {/* Cabecera de ficha: numeral grande + marca técnica sobre plancha blanca */}
              <div className="mb-7 flex items-start justify-between gap-4">
                <span className="text-2xl sm:text-3xl font-light tabular-nums leading-none tracking-tight text-[#9DA0A6]">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <span className="inline-flex h-16 w-16 flex-none items-center justify-center border border-[#E4E6EA] bg-white">
                  <PrincipleMark kind={p.mark} className="h-12 w-12" />
                </span>
              </div>

              <div className="mb-5 h-px bg-[#E4E6EA]" />

              <h3 className="mb-3 text-lg sm:text-xl font-semibold leading-tight tracking-tight text-[#101014]">
                {p.title}
              </h3>

              <p className="text-[15px] leading-relaxed text-[#3D4046]">{p.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
