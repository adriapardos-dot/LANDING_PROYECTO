import { PiggyBank, ShieldCheck, Shuffle, Sparkles } from "lucide-react"

import { SectionHeading } from "./section-heading"

const reasons = [
  { icon: PiggyBank, title: "Pensado para presupuestos ajustados", text: "Desde 50 €. Aquí nadie te juzga." },
  { icon: Shuffle, title: "Combina caminar, bici y transporte", text: "Si te sobra presupuesto, metemos un tramo en bus o tren para que llegues más lejos." },
  { icon: ShieldCheck, title: "Sin costes ocultos", text: "Rutas circulares: no hay billete de vuelta que se te olvide sumar." },
  { icon: Sparkles, title: "Hecho por y para gente joven", text: "Lo hemos montado pensando en cómo viajamos de verdad." },
]

/** 7. POR QUÉ LOWELY SCANNER — ventajas sobre fondo oscuro */
export function WhyUs() {
  return (
    <section aria-labelledby="porque-title" className="bg-ink py-16 text-white sm:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading id="porque-title" eyebrow="Por qué nosotros" title="Por qué Lowely Scanner" light />
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-sun text-ink">
                <Icon className="size-6" aria-hidden />
              </span>
              <h3 className="mt-4 text-lg font-bold">{title}</h3>
              <p className="mt-1 text-white/75">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
