import type { ServiceFaq } from "@/content/services";

/* Preguntas plegables sin JavaScript: la respuesta está siempre en el documento. */
export default function FaqList({ items }: { items: readonly ServiceFaq[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item.q} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-base font-medium leading-snug text-ink [&::-webkit-details-marker]:hidden">
            {item.q}
            <svg aria-hidden viewBox="0 0 20 20" className="h-5 w-5 flex-none" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <path d="M10 4v12" className="group-open:hidden" />
              <path d="M4 10h12" />
            </svg>
          </summary>
          <p className="max-w-3xl pb-5 text-sm leading-relaxed text-soft">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
