type Props = {
  title: string;
  text: string;
  secondaryHref?: string;
  secondaryLabel?: string;
};

/* Cierre de las páginas interiores: el mismo panel azul con que termina la home. */
export default function FinalCta({ title, text, secondaryHref, secondaryLabel }: Props) {
  return (
    <section className="band-dark p-10 sm:p-14 lg:p-16 animate-fade-up">
      <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <p className="section-tag animate-fade-up delay-100">Siguiente paso</p>
          <h2 className="mt-6 max-w-3xl text-h2 animate-fade-up delay-200">{title}</h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-soft animate-fade-up delay-300">{text}</p>
        </div>

        <div className="flex flex-wrap gap-3 animate-fade-up delay-400">
          <a href="/#contacto" className="xp-btn xp-btn--invert">
            Agendar diagnóstico
          </a>
          {secondaryHref && secondaryLabel ? (
            <a href={secondaryHref} className="xp-btn xp-btn--outline-light">
              {secondaryLabel}
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
