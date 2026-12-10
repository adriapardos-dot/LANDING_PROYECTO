import { generateRoute } from "@/lib/routes"

import { RouteResultCard } from "./route-result-card"
import { SectionHeading } from "./section-heading"

// Ruta de muestra fija: 150 € saliendo de Barcelona, 5 días, a pie + bus.
// El generador es determinista, así que siempre sale la misma ruta.
const EXAMPLE_BUDGET = 150
const example = generateRoute({
  budget: EXAMPLE_BUDGET,
  origin: "Barcelona",
  travellers: 1,
  days: 5,
  flexible: false,
  movements: ["pie", "bus"],
  accommodation: "albergue",
  routeTypes: ["costa"],
  pace: 40,
  group: "solo",
  petFriendly: false,
  signposted: true,
})!

/** 5. EJEMPLO DE RESULTADO — ruta de muestra */
export function ExampleRoute() {
  return (
    <section aria-labelledby="ejemplo-title" className="bg-sky/25 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          id="ejemplo-title"
          eyebrow="Ejemplo*"
          title="Esto es lo que te encuentras"
          subtitle="Una ruta por etapas, un precio cerrado y lo que te sobra para el bocata."
        />
        <div className="mt-10">
          <RouteResultCard route={example} budget={EXAMPLE_BUDGET} />
        </div>
        <p className="mt-3 text-xs text-ink/60">*Ruta y precios de ejemplo, orientativos.</p>
      </div>
    </section>
  )
}
