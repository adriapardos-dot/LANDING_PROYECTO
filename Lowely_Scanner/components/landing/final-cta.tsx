import { ArrowUp } from "lucide-react"

/** 10. CTA FINAL — bloque a ancho completo que vuelve al buscador */
export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="bg-ink py-16 text-white sm:py-20">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 text-center">
        <h2 id="cta-title" className="text-3xl font-extrabold sm:text-5xl">
          ¿Cuánto tienes? <span className="text-sun">Empieza tu viaje</span>
        </h2>
        <p className="max-w-xl text-lg text-white/80">Pon una cifra y deja que el camino te sorprenda.</p>
        <a
          href="#buscador"
          className="inline-flex items-center gap-2 rounded-full bg-orange px-8 py-4 font-heading text-lg font-bold text-ink shadow-lg shadow-orange/30 transition hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-sun"
        >
          ¿Hasta dónde llego? <ArrowUp className="size-5" aria-hidden />
        </a>
      </div>
    </section>
  )
}
