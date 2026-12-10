import { CircleHelp, Users, Route } from "lucide-react"

import { PRODUCT_INTRO } from "@/lib/content"
import { SectionHeading } from "./section-heading"

const ICONS = [Route, Users, CircleHelp]

/** PRESENTACIÓN DEL PRODUCTO — qué es, para quién y qué problema resuelve */
export function ProductIntro() {
  return (
    <section id="que-es" aria-labelledby="que-es-title" className="mx-auto max-w-6xl px-4 pt-16 sm:pt-24">
      <SectionHeading
        id="que-es-title"
        eyebrow="El proyecto"
        title="Viajar lejos no va de destinos, va de presupuesto"
        subtitle="Lowely Scanner le da la vuelta al buscador de viajes: primero lo que tienes, después el camino."
      />
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {PRODUCT_INTRO.map(({ title, text }, i) => {
          const Icon = ICONS[i]
          return (
            <article key={title} className="rounded-3xl bg-sky/25 p-6">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-ink text-sun">
                <Icon className="size-6" aria-hidden />
              </span>
              <h3 className="mt-4 text-xl font-bold text-ink">{title}</h3>
              <p className="mt-2 leading-relaxed text-ink/80">{text}</p>
            </article>
          )
        })}
      </div>
    </section>
  )
}
