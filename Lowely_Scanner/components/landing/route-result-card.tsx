import { ArrowRight, Footprints, Bike, Mountain, Route, BusFront, CalendarDays } from "lucide-react"

import { MOVEMENT_LABELS, type RouteResult } from "@/lib/routes"
import { RouteMap } from "./route-map"

/**
 * Tarjeta de resultado de una ruta por etapas.
 * Se usa en la sección de ejemplo y para mostrar lo que devuelve el buscador.
 */

const euro = (n: number) => `${n.toLocaleString("es-ES")} €`

export function RouteResultCard({
  route,
  budget,
  headingLevel = "h3",
}: {
  route: RouteResult
  budget: number
  headingLevel?: "h2" | "h3"
}) {
  const Heading = headingLevel
  const ModeIcon = route.mainMode === "bici" ? Bike : Footprints

  const breakdown = [
    { label: "Alojamiento", amount: route.lodgingCost },
    { label: "Comida y extras", amount: route.foodCost },
    ...(route.transportCost > 0 ? [{ label: "Tramos en transporte", amount: route.transportCost }] : []),
  ]

  return (
    <article className="overflow-hidden rounded-3xl bg-white text-ink shadow-xl ring-1 ring-ink/5">
      <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-2">
        {/* Columna izquierda: resumen + desglose */}
        <div>
          <p className="text-sm font-medium text-teal-ink">
            Con {euro(budget)} saliendo de {route.origin} recorres...
          </p>
          <p className="mt-1 font-heading text-5xl font-extrabold sm:text-6xl">
            {route.totalKm.toLocaleString("es-ES")} <span className="text-3xl">km</span>
          </p>
          <Heading className="mt-1 text-2xl font-bold">{route.name}</Heading>

          <ul className="mt-4 flex flex-wrap gap-2 text-sm">
            <li className="inline-flex items-center gap-1.5 rounded-full bg-sky/40 px-3 py-1 font-medium">
              <CalendarDays className="size-4" aria-hidden /> {route.days} {route.days === 1 ? "etapa" : "etapas"}
            </li>
            <li className="inline-flex items-center gap-1.5 rounded-full bg-sky/40 px-3 py-1 font-medium">
              <ModeIcon className="size-4" aria-hidden /> {MOVEMENT_LABELS[route.mainMode]}
            </li>
            {route.tags.map((t) => (
              <li key={t} className="rounded-full bg-sky/40 px-3 py-1 font-medium">
                {t}
              </li>
            ))}
          </ul>

          <dl className="mt-6 space-y-2">
            {breakdown.map((item) => (
              <div key={item.label} className="flex items-center justify-between border-b border-dashed border-ink/15 pb-2">
                <dt className="text-ink/75">{item.label}</dt>
                <dd className="font-semibold">{euro(item.amount)}</dd>
              </div>
            ))}
            <div className="flex items-center justify-between pt-1">
              <dt className="font-semibold">Te sobran</dt>
              <dd className="rounded-full bg-sun px-3 py-1 font-bold">{euro(route.leftover)}</dd>
            </div>
          </dl>

          <a
            href="#premium"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-orange px-6 py-3 font-semibold text-ink transition hover:brightness-105 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Ver ruta completa <ArrowRight className="size-4" aria-hidden />
          </a>
        </div>

        {/* Columna derecha: mapa + etapas */}
        <div>
          <RouteMap origin={route.origin} stages={route.stages} seed={route.seed} />
          <ol className="mt-4 max-h-64 space-y-2 overflow-y-auto pr-1" aria-label="Etapas de la ruta">
            {route.stages.map((s) => (
              <li key={s.n} className="flex items-start gap-3 rounded-2xl bg-sky/15 px-3 py-2">
                <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-sun text-sm font-bold">
                  {s.n}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">{s.title}</p>
                  <p className="flex flex-wrap gap-x-3 text-sm text-ink/75">
                    <span className="inline-flex items-center gap-1">
                      <Route className="size-3.5" aria-hidden /> {s.km} km
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Mountain className="size-3.5" aria-hidden /> +{s.ascent} m
                    </span>
                    {s.jump && (
                      <span className="inline-flex items-center gap-1 text-teal-ink">
                        <BusFront className="size-3.5" aria-hidden /> +{s.jump.km} km en {MOVEMENT_LABELS[s.jump.mode]}
                      </span>
                    )}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </article>
  )
}
