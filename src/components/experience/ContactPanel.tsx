import { CONTACT } from "@/config/contact";
import { TOPICS, type Topic } from "@/content/contact-topics";
import ContactForm from "./ContactForm";
import { CtaPanel, Fade, Magnetic, Rise, TrackedLink } from "./motion";

/* Cierre de la portada, de la página de Sevilla y de la academia: el panel azul, las vías de contacto y el formulario. */
export default function ContactPanel({ title, lead, topic = "project" }: { title: string; lead: string; topic?: Topic }) {
  return (
    <CtaPanel>
      <div className="xp-cta__pin" data-stage="cta">
        <div className="xp-cta__inner">
          <Rise as="h2" className="xp-cta__title xp-d" text={title} />
          <Fade as="p" className="xp-cta__lead" delay={0.2}>
            {lead}
          </Fade>
          <Fade className="xp-cta__actions" delay={0.32}>
            <Magnetic href="#formulario" className="xp-btn xp-btn--invert" slot>
              <span>{TOPICS[topic].send}</span>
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
      <ContactForm topic={topic} />
    </CtaPanel>
  );
}
