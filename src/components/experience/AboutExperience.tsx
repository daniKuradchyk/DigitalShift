import Link from "next/link";
import {
  ABOUT_CAPTIONS,
  ABOUT_HERO,
  ABOUT_MARK,
  ABOUT_PRICES,
  ABOUT_VOWS,
} from "@/content/about";
import { CTA, HERO } from "@/content/home";
import ContactPanel from "./ContactPanel";
import PricesTable from "./PricesTable";
import VoxelStage from "./VoxelStage";
import { Cursor, Drift, Fade, Magnetic, MotionRoot, Progress, Rise, StageGrab } from "./motion";

/* «Qué es Qubelia». La portada es el logo: el cubo visto desde la esquina que le falta, con la pieza
   haciendo de cola de la Q. Al avanzar, la pieza entra en su sitio. */
export default function AboutExperience() {
  return (
    <MotionRoot>
      <div className="xp xp-about">
        <Progress />
        <VoxelStage first="mark" captions={ABOUT_CAPTIONS} />
        <Cursor />

        <main id="contenido">
          <section className="xp-hero" data-stage="mark" aria-labelledby="xp-title">
            <StageGrab />
            <Drift className="xp-hero__main">
              <h1 id="xp-title" className="xp-hero__title xp-d">
                <Rise text={ABOUT_HERO.title[0]} delay={0.3} eager />{" "}
                <Rise text={ABOUT_HERO.title[1]} delay={0.46} className="xp-hero__l2" eager />
              </h1>
              <div className="xp-hero__row">
                <Fade as="p" className="xp-hero__lead" delay={0.8} eager>
                  {ABOUT_HERO.lead}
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
              <span className="xp-hero__hint">Arrastra el cubo para girarlo</span>
            </div>
          </section>

          <section className="xp-half xp-half--right" data-stage="whole" aria-labelledby="xp-mark">
            <div className="xp-half__in">
              <div className="xp-sheet">
                <p className="xp-tag">{ABOUT_MARK.tag}</p>
                <Rise as="h2" id="xp-mark" className="xp-h2 xp-d" text={ABOUT_MARK.title} />
                <p className="xp-half__end">{ABOUT_MARK.text}</p>
              </div>
            </div>
          </section>

          <section className="xp-half" data-stage="open" aria-labelledby="xp-prices">
            <div className="xp-half__in">
              <div className="xp-sheet">
                <p className="xp-tag">{ABOUT_PRICES.tag}</p>
                <Rise as="h2" id="xp-prices" className="xp-h2 xp-d" text={ABOUT_PRICES.title} />
                <PricesTable />
                <p className="xp-half__end">
                  {ABOUT_PRICES.note} <Link href={ABOUT_PRICES.link.href}>{ABOUT_PRICES.link.label}</Link>.
                </p>
              </div>
            </div>
          </section>

          <section className="xp-vows xp-pad" data-stage="floor">
            {ABOUT_VOWS.map((vow) => (
              <div key={vow.title}>
                <Rise as="h2" className="xp-h2 xp-d" text={vow.title} />
                <ul className="xp-rows">
                  {vow.rows.map((row, i) => (
                    <Fade as="li" key={row} delay={i * 0.06}>
                      {row}
                    </Fade>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <ContactPanel title={CTA.title} lead={CTA.lead} />
        </main>
      </div>
    </MotionRoot>
  );
}
