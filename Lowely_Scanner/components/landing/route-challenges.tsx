import { ArrowRight, Bike, CalendarDays, Footprints, Landmark, Mountain, Route, Trees, Warehouse, Waves } from "lucide-react"

import { SectionHeading } from "./section-heading"

/**
 * 6. RETOS — rutas tipo por presupuesto (sin destino: son rutas circulares por etapas).
 * `tone` elige el degradado del hueco de foto hasta tener imágenes reales.
 */
const challenges = [
  { budget: 90, name: "Senda Azul", type: "Costa", icon: Waves, mode: "pie", stages: 3, km: 64, tone: "from-teal to-sky" },
  { budget: 150, name: "Camino de los Pueblos", type: "Pueblos", icon: Warehouse, mode: "pie", stages: 5, km: 112, tone: "from-orange to-sun" },
  { budget: 220, name: "Travesía de las Cumbres", type: "Montaña", icon: Mountain, mode: "bici", stages: 4, km: 236, tone: "from-ink to-teal" },
  { budget: 300, name: "Ruta de los Bosques", type: "Naturaleza", icon: Trees, mode: "pie", stages: 7, km: 168, tone: "from-teal to-ink" },
  { budget: 380, name: "Ruta de los Faros", type: "Costa", icon: Waves, mode: "bici", stages: 6, km: 420, tone: "from-sun to-orange" },
  { budget: 450, name: "Camino de la Piedra", type: "Cultural", icon: Landmark, mode: "pie", stages: 10, km: 245, tone: "from-sky to-teal" },
] as const

export function RouteChallenges() {
  return (
    <section id="retos" aria-labelledby="retos-title" className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
      <SectionHeading
        id="retos-title"
        eyebrow="Retos Lowely"
        title="¿Cuántos km caben en tu bolsillo?"
        subtitle="Rutas que la peña ya está haciendo. Empiezas y acabas en tu ciudad."
      />

      {/* En móvil se desliza horizontalmente (scroll-snap); desde md pasa a grid */}
      <ul className="-mx-4 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
        {challenges.map((c) => {
          const TypeIcon = c.icon
          const ModeIcon = c.mode === "bici" ? Bike : Footprints
          return (
            <li
              key={c.name}
              className="w-[78%] shrink-0 snap-start overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-ink/5 transition hover:-translate-y-1 hover:shadow-lg sm:w-[45%] md:w-auto"
            >
              {/* Hueco para foto */}
              <div className={`relative flex aspect-[4/3] items-center justify-center bg-gradient-to-br ${c.tone}`}>
                <TypeIcon className="size-12 text-white/60" aria-hidden />
                <span className="sr-only">Foto pendiente</span>
                <span className="absolute top-3 left-3 rounded-full bg-sun px-3 py-1 font-heading text-sm font-bold text-ink">
                  Con {c.budget} €
                </span>
                <span className="absolute top-3 right-3 rounded-full bg-white/85 px-3 py-1 text-xs font-semibold text-ink">
                  {c.type}
                </span>
              </div>
              <div className="p-5">
                <h3 className="text-xl font-bold text-ink">
                  <span className="sr-only">Con {c.budget} €: </span>
                  {c.name}
                </h3>
                <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium text-ink/75">
                  <li className="inline-flex items-center gap-1.5">
                    <Route className="size-4" aria-hidden /> {c.km} km
                  </li>
                  <li className="inline-flex items-center gap-1.5">
                    <CalendarDays className="size-4" aria-hidden /> {c.stages} etapas
                  </li>
                  <li className="inline-flex items-center gap-1.5">
                    <ModeIcon className="size-4" aria-hidden /> {c.mode === "bici" ? "En bici" : "A pie"}
                  </li>
                </ul>
                <a
                  href="#buscador"
                  className="mt-4 inline-flex items-center gap-1 rounded-full bg-orange px-4 py-2 text-sm font-semibold text-ink hover:brightness-105"
                  aria-label={`Probar el reto ${c.name} con ${c.budget} euros`}
                >
                  Acepto el reto <ArrowRight className="size-4" aria-hidden />
                </a>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
