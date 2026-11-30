import Link from "next/link";
import { CONTACT } from "@/config/contact";
import { CLIENTS, CTA, HERO, MANIFESTO, METHOD, TERMS, TOOLS, WORK } from "@/content/home";
import ContactForm from "./ContactForm";
import HomeFaqs from "./HomeFaqs";
import ServicesPin from "./ServicesPin";
import VoxelStage from "./VoxelStage";
import {
  Counter,
  CtaPanel,
  Cursor,
  Drift,
  Fade,
  Magnetic,
  MethodLine,
  MotionRoot,
  Names,
  Progress,
  Rise,
  ScrubText,
  StageGrab,
  TrackedLink,
} from "./motion";

/* La home. Todo gira alrededor de la pieza (VoxelStage): cada sección marca
   con `data-stage` la forma que debe tomar cuando pasa por el centro de la pantalla. */
export default function HomeExperience() {
  return (
    <MotionRoot>
      <div className="xp">
        <Progress />
        <VoxelStage />
        <Cursor />

        <main id="contenido">
          {/* ── Portada ─────────────────────────────────────────────── */}
          <section className="xp-hero" data-stage="hero" aria-labelledby="xp-title">
            <StageGrab />
            <Drift className="xp-hero__main">
              {/* El rótulo va dentro del h1 para que el titular conserve «software a medida».
                  Los espacios y las barras son texto real: así se lee bien sin estilos. */}
              <h1 id="xp-title">
                <span className="xp-hero__kicker">{HERO.kicker.join(" / ")}</span>{" "}
                <span className="xp-hero__title xp-d">
                  <Rise text={HERO.title[0]} delay={0.3} eager />{" "}
                  <Rise text={HERO.title[1]} delay={0.46} className="xp-hero__l2" eager />
                </span>
              </h1>
              <div className="xp-hero__row">
                <Fade as="p" className="xp-hero__lead" delay={0.8} eager>
                  {HERO.lead}
                </Fade>
                <Fade delay={0.95} eager>
                  <Magnetic href="#contacto" className="xp-btn" slot>
                    <span>{HERO.cta}</span>
                    <span className="xp-btn__arrow" aria-hidden>
                      ↗
                    </span>
                  </Magnetic>
                </Fade>
              </div>
            </Drift>
            <div className="xp-hero__foot">
              <span>Desliza</span>
              <span className="xp-hero__scroll" aria-hidden />
              <span className="xp-hero__hint">Arrastra la pieza para girarla</span>
            </div>
          </section>

          {/* ── Manifiesto ──────────────────────────────────────────── */}
          <section className="xp-mani" data-stage="cloud">
            <h2 className="xp-tag">Qué hacemos</h2>
            <ScrubText text={MANIFESTO} className="xp-mani__text xp-d" />
          </section>

          {/* ── Servicios ───────────────────────────────────────────── */}
          <ServicesPin />

          {/* ── Trabajos ────────────────────────────────────────────── */}
          <section id="resultados" className="xp-work" data-stage="floor" aria-labelledby="xp-work-title">
            <p className="xp-tag xp-pad">Experiencia del equipo en proyectos para</p>
            <Names items={CLIENTS} />
            <div className="xp-pad">
              <div className="xp-work__head">
                <h2 id="xp-work-title" className="xp-tag">
                  Trabajos
                </h2>
                <Link href="/casos" className="xp-link">
                  Ver los casos <span aria-hidden>→</span>
                </Link>
              </div>
              <ul className="xp-work__rows">
                {WORK.map((w) => (
                  <Fade as="li" key={w.label} className="xp-work__row">
                    <span className="xp-work__sector">{w.sector}</span>
                    <p className="xp-work__metric xp-d">
                      <Counter to={w.value} prefix={w.prefix} suffix={w.suffix} />
                      <span className="xp-work__label">{w.label}</span>
                    </p>
                    <p className="xp-work__what">{w.what}</p>
                  </Fade>
                ))}
              </ul>
            </div>
          </section>

          {/* ── Condiciones ─────────────────────────────────────────── */}
          <section id="condiciones" className="xp-terms xp-pad" data-stage="floor" aria-labelledby="xp-terms-title">
            <p className="xp-tag">Condiciones</p>
            <Rise
              as="h2"
              id="xp-terms-title"
              className="xp-h2 xp-d"
              text="Alcance, plazo y precio, cerrados antes de empezar."
            />
            <dl className="xp-terms__grid">
              {TERMS.map((t, i) => (
                <Fade key={t.k} className="xp-terms__item" delay={i * 0.09}>
                  <dt>{t.k}</dt>
                  <dd>
                    <strong className="xp-d">
                      <Counter to={t.value} prefix={t.prefix} suffix={t.suffix} />
                    </strong>
                    <span>{t.d}</span>
                  </dd>
                </Fade>
              ))}
            </dl>
          </section>

          {/* ── Método ──────────────────────────────────────────────── */}
          <section id="metodologia" className="xp-method xp-pad" data-stage="floor" aria-labelledby="xp-method-title">
            <p className="xp-tag">Método</p>
            <Rise
              as="h2"
              id="xp-method-title"
              className="xp-h2 xp-d"
              text="Cuatro pasos y una demostración cada quince días."
            />
            <MethodLine steps={METHOD} />
          </section>

          {/* ── Herramientas ────────────────────────────────────────── */}
          <section className="xp-tools xp-pad" data-stage="floor" aria-labelledby="xp-tools-title">
            <p className="xp-tag">Herramientas</p>
            <Rise as="h2" id="xp-tools-title" className="xp-h2 xp-d" text="Haz números antes de hablar con nadie." />
            <ul className="xp-tools__rows">
              {TOOLS.map((tool, i) => (
                <Fade as="li" key={tool.href} delay={i * 0.07}>
                  <Link href={tool.href} className="xp-tools__row">
                    <span className="xp-tools__title xp-d">{tool.title}</span>
                    <span className="xp-tools__text">{tool.text}</span>
                    <span className="xp-tools__arrow" aria-hidden>
                      ↗
                    </span>
                  </Link>
                </Fade>
              ))}
            </ul>
          </section>

          {/* ── Preguntas ───────────────────────────────────────────── */}
          <section id="faq" className="xp-faqs xp-pad" data-stage="floor" aria-labelledby="xp-faq-title">
            <div>
              <p className="xp-tag">Preguntas</p>
              <Rise as="h2" id="xp-faq-title" className="xp-h2 xp-d" text="Lo que se pregunta antes de firmar." />
            </div>
            <HomeFaqs />
          </section>

          {/* ── Contacto ────────────────────────────────────────────── */}
          <CtaPanel>
            <div className="xp-cta__pin" data-stage="cta">
              <div className="xp-cta__inner">
                <Rise as="h2" className="xp-cta__title xp-d" text={CTA.title} />
                <Fade as="p" className="xp-cta__lead" delay={0.2}>
                  {CTA.lead}
                </Fade>
                <Fade className="xp-cta__actions" delay={0.32}>
                  <Magnetic href="#formulario" className="xp-btn xp-btn--invert" slot>
                    <span>{HERO.cta}</span>
                    <span className="xp-btn__arrow" aria-hidden>
                      ↗
                    </span>
                  </Magnetic>
                  <TrackedLink
                    channel="email"
                    placement="contact_section"
                    href={`mailto:${CONTACT.email}`}
                    className="xp-link"
                  >
                    {CONTACT.email}
                  </TrackedLink>
                  <TrackedLink channel="phone" placement="contact_section" href={CONTACT.phoneHref} className="xp-link">
                    {CONTACT.phone}
                  </TrackedLink>
                </Fade>
              </div>
            </div>
            <ContactForm />
          </CtaPanel>
        </main>
      </div>
    </MotionRoot>
  );
}
