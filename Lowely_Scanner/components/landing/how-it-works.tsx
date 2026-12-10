import { MapPinned, SlidersHorizontal, Wallet } from "lucide-react"

import { SectionHeading } from "./section-heading"

const steps = [
  { icon: Wallet, title: "Pon tu presupuesto", text: "Dinos cuánto tienes y desde dónde quieres salir." },
  { icon: SlidersHorizontal, title: "Elige tus filtros", text: "A pie o en bici, albergue o camping, costa o montaña... o déjalo abierto." },
  {
    icon: MapPinned,
    title: "Recibe tu ruta por etapas",
    text: "Te generamos la ruta más larga que puedes pagar, etapa a etapa y con el desglose de gastos.",
  },
]

/** 4. CÓMO FUNCIONA — 3 pasos */
export function HowItWorks() {
  return (
    <section id="como-funciona" aria-labelledby="como-funciona-title" className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
      <SectionHeading id="como-funciona-title" eyebrow="Así de fácil" title="Cómo funciona" />
      <ol className="mt-10 grid gap-6 md:grid-cols-3">
        {steps.map(({ icon: Icon, title, text }, i) => (
          <li key={title} className="relative rounded-3xl bg-white p-6 shadow-sm ring-1 ring-ink/5">
            <span className="absolute top-5 right-6 font-heading text-5xl font-extrabold text-sky/60" aria-hidden>
              {i + 1}
            </span>
            <span className="flex size-12 items-center justify-center rounded-2xl bg-teal text-white">
              <Icon className="size-6" aria-hidden />
            </span>
            <h3 className="mt-4 text-xl font-bold text-ink">
              <span className="sr-only">Paso {i + 1}: </span>
              {title}
            </h3>
            <p className="mt-1 text-ink/70">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
