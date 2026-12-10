import { Backpack, MapPin } from "lucide-react"

import { RouteSearch } from "./search/route-search"

/** 2. HERO + BUSCADOR — eslogan, subtítulo e ilustración de ruta */
export function Hero() {
  return (
    <section id="buscador" aria-labelledby="hero-title" className="relative overflow-hidden bg-sky">
      {/* Ilustración decorativa: ruta punteada con chinchetas */}
      <svg
        aria-hidden
        className="pointer-events-none absolute -right-10 top-6 hidden h-72 w-[34rem] text-ink/25 md:block"
        viewBox="0 0 540 280"
        fill="none"
      >
        <path
          d="M10 250 C 120 230, 120 120, 230 140 S 360 40, 520 30"
          stroke="currentColor"
          strokeWidth="3"
          strokeDasharray="10 10"
          strokeLinecap="round"
        />
        <circle cx="10" cy="250" r="8" fill="#219EBC" />
        <circle cx="230" cy="140" r="6" fill="#023047" fillOpacity="0.4" />
        <circle cx="520" cy="30" r="10" fill="#FB8500" />
      </svg>

      <div className="relative mx-auto max-w-6xl px-4 pt-10 pb-16 sm:pt-16">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/60 px-3 py-1 text-sm font-semibold text-ink">
            <Backpack className="size-4" aria-hidden /> Rutas por etapas para mochileros
          </p>
          <h1 id="hero-title" className="mt-4 text-4xl leading-[1.05] font-extrabold text-ink sm:text-5xl lg:text-6xl">
            Dinos cuánto tienes.{" "}
            {/* Subrayado amarillo que se adapta si el texto salta de línea */}
            <span className="box-decoration-clone bg-[linear-gradient(transparent_62%,rgb(255_183_3/0.85)_62%)]">
              Te decimos hasta dónde llegas.
            </span>
          </h1>
          <p className="mt-4 text-lg text-ink/90">
            Tú pones el presupuesto y el punto de salida. Nosotros te trazamos la ruta por etapas más larga que puedes pagar, al estilo del Camino.
          </p>
        </div>

        <div className="mt-8">
          <RouteSearch />
        </div>

        <p className="mt-4 flex items-center gap-1.5 text-sm text-ink/90">
          <MapPin className="size-4" aria-hidden /> Rutas circulares: empiezas y acabas en el mismo sitio, sin billete de vuelta.
        </p>
      </div>
    </section>
  )
}
