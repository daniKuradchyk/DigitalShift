import Link from "next/link";
import { HERO } from "@/content/home";
import { priceRange, weeksRange } from "@/content/prices";
import type { ServiceSlug } from "@/content/services";
import VoxelStage from "./VoxelStage";
import { Cursor, Drift, Fade, Magnetic, MotionRoot, Progress, Rise, ScrubText, StageGrab } from "./motion";
import type { SceneKey } from "./stage";
import { CAPTIONS } from "./themes";

/** Cada servicio abre con su figura de la portada. */
const SERVICE: Record<ServiceSlug, { scene: SceneKey; name: readonly [string, string]; price: string; first: string }> = {
  "software-a-medida": { scene: "layers", name: ["Software", "a medida."], price: "Primer módulo", first: "Primera entrega" },
  "web-a-medida": { scene: "window", name: ["Web", "a medida."], price: "Inversión", first: "Primera entrega" },
  "automatizacion-integraciones": {
    scene: "flow",
    name: ["Automatización", "e integraciones."],
    price: "Inversión",
    first: "Primera entrega",
  },
  "crm-intranet-a-medida": { scene: "columns", name: ["CRM e intranet", "a medida."], price: "Inversión", first: "Primera fase" },
};

type Props = {
  slug: ServiceSlug;
  /** La postura, en una frase. */
  claim: string;
  heading?: string;
  text: string;
  /** Cuándo no contratarlo. */
  honesty: string;
  /** Dos condiciones más, junto al precio y el plazo. */
  facts: ReadonlyArray<{ k: string; v: string }>;
  children: React.ReactNode;
};

/* Página de servicio: portada con la figura, qué es y cuándo no, y el detalle sobre fondo liso. */
export default function ServicePage({ slug, claim, heading = "Qué hacemos", text, honesty, facts, children }: Props) {
  const { scene, name, price, first } = SERVICE[slug];
  const captions = {
    [scene]: CAPTIONS[scene].replace(/^Fig\. \d+/, "Fig. 01"),
    cloud: CAPTIONS.cloud,
  };
  const specs = [{ k: price, v: priceRange(slug) }, { k: first, v: weeksRange(slug) }, ...facts];

  return (
    <MotionRoot>
      <div className="xp xp-service" data-long={name[0].length > 10 ? "" : undefined}>
        <Progress />
        <VoxelStage first={scene} captions={captions} />
        <Cursor />

        <main id="contenido">
          <section className="xp-hero" data-stage={scene} aria-labelledby="xp-title">
            <StageGrab />
            <Drift className="xp-hero__main">
              <nav aria-label="Migas" className="xp-hero__kicker">
                <Link href="/servicios">Servicios</Link> /{" "}
                <span aria-current="page">{name.join(" ").replace(".", "")}</span>
              </nav>
              <h1 id="xp-title" className="xp-hero__title xp-d">
                <Rise text={name[0]} delay={0.2} eager /> <Rise text={name[1]} delay={0.34} className="xp-hero__l2" eager />
              </h1>
              <div className="xp-hero__row">
                <Fade as="p" className="xp-hero__lead" delay={0.65} eager>
                  {claim}
                </Fade>
                <Fade delay={0.8} eager>
                  <Magnetic href="/#contacto" className="xp-btn" slot>
                    <span>{HERO.cta}</span>
                    <span className="xp-btn__arrow" aria-hidden>
                      ↗
                    </span>
                  </Magnetic>
                </Fade>
              </div>
            </Drift>
            <dl className="xp-specs">
              {specs.map((s) => (
                <div key={s.k}>
                  <dt>{s.k}</dt>
                  <dd>{s.v}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="xp-mani" data-stage="cloud">
            <h2 className="xp-tag">{heading}</h2>
            <ScrubText text={text} className="xp-mani__text xp-d" />
            <div className="xp-honest">
              <p className="xp-tag">Lo que también te diremos</p>
              <p>{honesty}</p>
            </div>
          </section>

          <div className="xp-rest divide-y divide-line">
            <span className="xp-hold" data-stage="out" aria-hidden />
            {children}
          </div>
        </main>
      </div>
    </MotionRoot>
  );
}
