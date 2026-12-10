import { ChevronDown } from "lucide-react"

import { SectionHeading } from "./section-heading"

import { FAQS } from "@/lib/content"

/** 9. FAQ — acordeón con <details>/<summary> nativo (accesible por teclado sin JS) */
export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-sky/25 py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 lg:grid-cols-[1fr_2fr]">
        <SectionHeading
          id="faq-title"
          eyebrow="FAQ"
          title="Preguntas frecuentes"
          subtitle="¿Te queda alguna duda? Escríbenos."
        />
        <div className="space-y-3">
          {FAQS.map(({ q, a }) => (
            <details key={q} className="group rounded-2xl bg-white shadow-sm ring-1 ring-ink/5 open:ring-teal">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl p-5 font-heading text-lg font-semibold text-ink focus-visible:outline-3 focus-visible:outline-teal [&::-webkit-details-marker]:hidden">
                {q}
                <ChevronDown className="size-5 shrink-0 text-teal transition group-open:rotate-180" aria-hidden />
              </summary>
              <p className="px-5 pb-5 text-ink/75">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
