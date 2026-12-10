import { Quote, User } from "lucide-react"

import { SectionHeading } from "./section-heading"

/**
 * 8. OPINIONES — PLACEHOLDER
 * Estructura lista para 3 testimonios reales (foto, nombre, ruta, texto).
 * Cuando los tengamos, rellenar este array y quitar el estilo punteado.
 */
const testimonials = [1, 2, 3].map((n) => ({
  id: n,
  photo: null as string | null,
  name: "Nombre pendiente",
  route: "Ciudad → Ciudad · -- €",
  text: "Aquí irá la opinión real de alguien que haya viajado con Lowely Scanner.",
}))

export function Testimonials() {
  return (
    <section id="opiniones" aria-labelledby="opiniones-title" className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
      <SectionHeading
        id="opiniones-title"
        eyebrow="Opiniones"
        title="Lo que dicen los que ya han ido"
        subtitle="Muy pronto, opiniones de viajeros reales."
      />
      <ul className="mt-10 grid gap-6 md:grid-cols-3">
        {testimonials.map((t) => (
          <li key={t.id} className="rounded-3xl border-2 border-dashed border-ink/20 bg-white p-6">
            <Quote className="size-8 text-sky" aria-hidden />
            <p className="mt-3 text-ink/50 italic">{t.text}</p>
            <div className="mt-6 flex items-center gap-3">
              <span className="flex size-12 items-center justify-center rounded-full bg-sky/40 text-ink/50">
                <User className="size-6" aria-hidden />
                <span className="sr-only">Foto pendiente</span>
              </span>
              <div>
                <p className="font-semibold text-ink/60">{t.name}</p>
                <p className="text-sm text-ink/50">{t.route}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
