"use client";

import Link from "next/link";
import { useState } from "react";
import { faqItems, type FaqItem } from "@/content/faqs";

/* Preguntas frecuentes en acordeón. Las respuestas están siempre en el
   documento (las usa el marcado FAQPage de la página); solo se pliegan. */
export default function HomeFaqs({ items = faqItems }: { items?: FaqItem[] }) {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <ul className="xp-faq">
      {items.map((faq) => {
        const isOpen = open === faq.id;
        return (
          <li key={faq.id} data-open={isOpen ? "" : undefined}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-${faq.id}`}
                onClick={() => setOpen(isOpen ? null : faq.id)}
              >
                <span className="xp-faq__cat">{faq.category}</span>
                <span className="xp-faq__q">{faq.q}</span>
                <span className="xp-faq__sign" aria-hidden />
              </button>
            </h3>
            <div id={`faq-${faq.id}`} className="xp-faq__a" aria-hidden={!isOpen}>
              <div>
                <p>
                  {faq.a}
                  {faq.link && (
                    <>
                      {" "}
                      <Link href={faq.link.href} className="xp-link">
                        {faq.link.label} <span aria-hidden>→</span>
                      </Link>
                    </>
                  )}
                </p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
