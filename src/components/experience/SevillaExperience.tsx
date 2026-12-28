import Link from "next/link";
import { CTA } from "@/content/home";
import {
  SEVILLA_APPS,
  SEVILLA_CAPTIONS,
  SEVILLA_FAQS,
  SEVILLA_FIT,
  SEVILLA_HERO,
  SEVILLA_METHOD,
  SEVILLA_NO,
  SEVILLA_PRICES,
  SEVILLA_STORY,
} from "@/content/sevilla";
import ContactPanel from "./ContactPanel";
import HomeFaqs from "./HomeFaqs";
import PricesTable from "./PricesTable";
import VoxelStage from "./VoxelStage";
import { Counter, Cursor, Drift, Fade, Magnetic, MethodLine, MotionRoot, Progress, Rise, StageGrab } from "./motion";

/* «Software a medida en Sevilla». Los 125 cubos son la Giralda: 98 el alminar y 27 el campanario,
   que baja y encaja al avanzar. */
export default function SevillaExperience() {
  return (
    <MotionRoot>
      <div className="xp xp-sevilla">
        <Progress />
        <VoxelStage first="alminar" captions={SEVILLA_CAPTIONS} />
        <Cursor />

        <main id="contenido">
          <section className="xp-hero" data-stage="alminar" aria-labelledby="xp-title">
            <StageGrab />
            <Drift className="xp-hero__main">
              <nav aria-label="Migas" className="xp-hero__kicker">
                <Link href="/area">Dónde trabajamos</Link> / <span aria-current="page">Sevilla</span>
              </nav>
              <h1 id="xp-title" className="xp-hero__title xp-d">
                <Rise text={SEVILLA_HERO.title[0]} delay={0.2} eager />{" "}
                <Rise text={SEVILLA_HERO.title[1]} delay={0.3} eager />{" "}
                <Rise text={SEVILLA_HERO.title[2]} delay={0.42} className="xp-hero__l2" eager />
              </h1>
              <div className="xp-hero__row" data-room>
                <Fade as="p" className="xp-hero__lead" delay={0.7} eager>
                  {SEVILLA_HERO.lead}
                </Fade>
                <Fade className="xp-sevilla__actions" delay={0.85} eager>
                  <Magnetic href="#contacto" className="xp-btn" slot>
                    <span>{SEVILLA_HERO.cta}</span>
                    <span className="xp-btn__arrow" aria-hidden>
                      ↗
                    </span>
                  </Magnetic>
                  <a href="#precios" className="xp-link">
                    {SEVILLA_HERO.prices}
                  </a>
                </Fade>
              </div>
            </Drift>
            <div className="xp-hero__foot">
              <span>Desliza</span>
              <span className="xp-hero__scroll" aria-hidden />
              <span className="xp-hero__hint">Arrastra la torre para girarla</span>
            </div>
          </section>

          <section className="xp-half" data-stage="giralda" aria-labelledby="xp-story">
            <div className="xp-half__in">
              <div className="xp-sheet">
                <p className="xp-tag">{SEVILLA_STORY.tag}</p>
                <Rise as="h2" id="xp-story" className="xp-h2 xp-d" text={SEVILLA_STORY.title} />
                <p className="xp-half__end">{SEVILLA_STORY.text}</p>
                <p className="xp-rows__note">{SEVILLA_STORY.note}</p>
              </div>
            </div>
          </section>

          <section className="xp-half xp-half--right" data-stage="torre" aria-labelledby="xp-prices">
            <div className="xp-half__in">
              <div id="precios" className="xp-sheet">
                <p className="xp-tag">{SEVILLA_PRICES.tag}</p>
                <Rise as="h2" id="xp-prices" className="xp-h2 xp-d" text={SEVILLA_PRICES.title} />
                <PricesTable />
                <p className="xp-half__end">
                  {SEVILLA_PRICES.note} <Link href={SEVILLA_PRICES.link.href}>{SEVILLA_PRICES.link.label}</Link>.
                </p>
              </div>
            </div>
          </section>

          <section className="xp-fits xp-pad" data-stage="floor" aria-labelledby="xp-apps-title">
            <div>
              <p className="xp-tag">{SEVILLA_APPS.tag}</p>
              <Rise as="h2" id="xp-apps-title" className="xp-h2 xp-d" text={SEVILLA_APPS.title} />
            </div>
            <div>
              <p className="xp-fits__lead">{SEVILLA_APPS.text}</p>
              <ul className="xp-rows">
                {SEVILLA_APPS.rows.map((row, i) => (
                  <Fade as="li" key={row} delay={i * 0.06}>
                    {row}
                  </Fade>
                ))}
              </ul>
              <p className="xp-half__end">
                {SEVILLA_APPS.price} También hacemos{" "}
                {SEVILLA_APPS.also.map(({ label, href }, i) => (
                  <span key={href}>
                    {i > 0 && (i === SEVILLA_APPS.also.length - 1 ? " y " : ", ")}
                    <Link href={href}>{label}</Link>
                  </span>
                ))}
                .
              </p>
            </div>
          </section>

          <section className="xp-method xp-pad" data-stage="floor" aria-labelledby="xp-method-title">
            <p className="xp-tag">{SEVILLA_METHOD.tag}</p>
            <Rise as="h2" id="xp-method-title" className="xp-h2 xp-d" text={SEVILLA_METHOD.title} />
            <MethodLine steps={SEVILLA_METHOD.steps} />
          </section>

          <section className="xp-local xp-pad" data-stage="floor" aria-labelledby="xp-local-title">
            <p className="xp-tag">{SEVILLA_FIT.tag}</p>
            <Rise as="h2" id="xp-local-title" className="xp-h2 xp-d" text={SEVILLA_FIT.title} />
            <ul className="xp-local__rows">
              {SEVILLA_FIT.rows.map((row) => (
                <Fade as="li" key={row.sector}>
                  <h3 className="xp-local__sector">{row.sector}</h3>
                  <p className="xp-local__text xp-d">{row.text}</p>
                  <p className="xp-local__data">
                    <strong className="xp-d">
                      <Counter to={row.value} suffix={row.suffix} />
                    </strong>{" "}
                    {row.label}
                  </p>
                </Fade>
              ))}
            </ul>
            <p className="xp-local__sources">
              Fuentes:{" "}
              {SEVILLA_FIT.sources.map((source, i) => (
                <span key={source.href}>
                  {i > 0 && " · "}
                  <a href={source.href} rel="noopener">
                    {source.label}
                  </a>
                </span>
              ))}
              .
            </p>
          </section>

          <section className="xp-fits xp-pad" data-stage="floor" aria-labelledby="xp-no-title">
            <div>
              <p className="xp-tag">{SEVILLA_NO.tag}</p>
              <Rise as="h2" id="xp-no-title" className="xp-h2 xp-d" text={SEVILLA_NO.title} />
            </div>
            <div>
              <ul className="xp-rows">
                {SEVILLA_NO.rows.map((row, i) => (
                  <Fade as="li" key={row} delay={i * 0.06}>
                    {row}
                  </Fade>
                ))}
              </ul>
              <p className="xp-half__end">{SEVILLA_NO.end}</p>
            </div>
          </section>

          <section id="faq" className="xp-faqs xp-pad" data-stage="floor" aria-labelledby="xp-faq-title">
            <div>
              <p className="xp-tag">Preguntas</p>
              <Rise as="h2" id="xp-faq-title" className="xp-h2 xp-d" text="Lo que se pregunta en Sevilla antes de firmar." />
            </div>
            <HomeFaqs items={SEVILLA_FAQS} />
          </section>

          <ContactPanel title={CTA.title} lead={CTA.lead} />
        </main>
      </div>
    </MotionRoot>
  );
}
