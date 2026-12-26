import { CAREERS_CAPTIONS, CAREERS_HERO, IN_PLACE, NOT_A_FIT } from "@/content/careers";
import ApplyForm from "./ApplyForm";
import VoxelStage from "./VoxelStage";
import { CtaPanel, Cursor, Drift, Fade, Magnetic, MotionRoot, Progress, Rise, StageGrab } from "./motion";

/* «Trabaja con nosotros». Al cubo le falta la pieza de siempre, que aquí son 27 puntos: uno por
   cada letra del abecedario. Quien escribe su nombre la va poniendo. */
export default function CareersExperience() {
  return (
    <MotionRoot>
      <div className="xp xp-jobs">
        <Progress />
        <VoxelStage first="gap" captions={CAREERS_CAPTIONS} />
        <Cursor />

        <main id="contenido">
          <section className="xp-hero" data-stage="gap" aria-labelledby="xp-title">
            <StageGrab />
            <Drift className="xp-hero__main">
              <h1 id="xp-title">
                <span className="xp-hero__kicker">{CAREERS_HERO.kicker}</span>{" "}
                <span className="xp-hero__title xp-d">
                  <Rise text={CAREERS_HERO.title[0]} delay={0.3} eager />{" "}
                  <Rise text={CAREERS_HERO.title[1]} delay={0.46} className="xp-hero__l2" eager />
                </span>
              </h1>
              <div className="xp-hero__row">
                <Fade as="p" className="xp-hero__lead" delay={0.8} eager>
                  {CAREERS_HERO.lead}
                </Fade>
                <Fade delay={0.95} eager>
                  <Magnetic href="#nombre" className="xp-btn">
                    <span>{CAREERS_HERO.cta}</span>
                    <span className="xp-btn__arrow" aria-hidden>
                      ↓
                    </span>
                  </Magnetic>
                </Fade>
              </div>
            </Drift>
            <div className="xp-hero__foot">
              <span>Desliza</span>
              <span className="xp-hero__scroll" aria-hidden />
              <span className="xp-hero__hint">Arrastra el cubo para girarlo</span>
            </div>
          </section>

          <section className="xp-half xp-half--right" data-stage="under" aria-labelledby="xp-in-place">
            <div className="xp-half__in">
              <div className="xp-sheet">
                <p className="xp-tag">{IN_PLACE.tag}</p>
                <Rise as="h2" id="xp-in-place" className="xp-h2 xp-d" text={IN_PLACE.title} />
                <ul className="xp-rows">
                  {IN_PLACE.rows.map((row, i) => (
                    <Fade as="li" key={row} delay={i * 0.07}>
                      {row}
                    </Fade>
                  ))}
                </ul>
                <p className="xp-rows__note">{IN_PLACE.stack}</p>
              </div>
            </div>
          </section>

          <section className="xp-half" data-stage="plank" aria-labelledby="xp-not-a-fit">
            <div className="xp-half__in">
              <div className="xp-sheet">
                <p className="xp-tag">{NOT_A_FIT.tag}</p>
                <Rise as="h2" id="xp-not-a-fit" className="xp-h2 xp-d" text={NOT_A_FIT.title} />
                <ul className="xp-rows xp-rows--big xp-d">
                  {NOT_A_FIT.rows.map((row, i) => (
                    <Fade as="li" key={row} delay={i * 0.07}>
                      {row}
                    </Fade>
                  ))}
                </ul>
                <p className="xp-half__end">{NOT_A_FIT.end}</p>
              </div>
            </div>
          </section>

          <CtaPanel id="candidatura" side={2.4}>
            <ApplyForm />
          </CtaPanel>
        </main>
      </div>
    </MotionRoot>
  );
}
