"use client"

import { useState } from "react"
import { Check, Crown, Minus } from "lucide-react"

import { SectionHeading } from "./section-heading"

/**
 * PREMIUM — comparativa Gratis vs Premium con selector mensual/anual.
 * Precios orientativos (placeholder). El botón aún no lleva a ningún pago.
 */

const PRICES = { mensual: 3.99, anual: 29.99 }

const features: { label: string; free: boolean | string; premium: boolean | string }[] = [
  { label: "Generar rutas por etapas", free: "3 al mes", premium: "Ilimitadas" },
  { label: "Desglose de gastos por etapa", free: true, premium: true },
  { label: "Filtros avanzados", free: true, premium: true },
  { label: "Mapa offline y archivo GPX para el móvil", free: false, premium: true },
  { label: "Guardar y editar etapas a tu gusto", free: false, premium: true },
  { label: "Alertas cuando bajan los albergues de tu ruta", free: false, premium: true },
  { label: "Rutas en grupo: compártelas y repartid gastos", free: false, premium: true },
  { label: "Credencial digital con sellos de cada etapa", free: false, premium: true },
  { label: "Sin anuncios", free: false, premium: true },
]

const euro = (n: number) => n.toLocaleString("es-ES", { minimumFractionDigits: 2 }) + " €"

function Cell({ value, highlight = false }: { value: boolean | string; highlight?: boolean }) {
  // highlight = tarjeta Premium (fondo oscuro)
  if (typeof value === "string")
    return <span className={`text-sm font-semibold ${highlight ? "text-sun" : "text-ink/70"}`}>{value}</span>
  return value ? (
    <>
      <Check className={`size-5 ${highlight ? "text-orange" : "text-teal"}`} aria-hidden />
      <span className="sr-only">Incluido</span>
    </>
  ) : (
    <>
      <Minus className="size-5 text-ink/25" aria-hidden />
      <span className="sr-only">No incluido</span>
    </>
  )
}

export function Premium() {
  const [billing, setBilling] = useState<"mensual" | "anual">("anual")
  const monthlyEquivalent = billing === "anual" ? PRICES.anual / 12 : PRICES.mensual
  const saving = Math.round((1 - PRICES.anual / (PRICES.mensual * 12)) * 100)

  return (
    <section id="premium" aria-labelledby="premium-title" className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          id="premium-title"
          eyebrow="Lowely Premium"
          title="Para los que no paran de caminar"
          subtitle="Rutas ilimitadas, mapas sin cobertura y alertas de precio. Menos que un café al mes."
        />

        {/* Selector mensual / anual */}
        <fieldset className="shrink-0">
          <legend className="sr-only">Forma de pago</legend>
          <div className="inline-flex rounded-full bg-sky/30 p-1">
            {(["mensual", "anual"] as const).map((b) => (
              <label
                key={b}
                className="cursor-pointer rounded-full px-4 py-2 text-sm font-semibold text-ink transition has-checked:bg-ink has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-teal"
              >
                <input type="radio" name="billing" value={b} checked={billing === b} onChange={() => setBilling(b)} className="sr-only" />
                {b === "mensual" ? "Mensual" : "Anual"}
                {b === "anual" && <span className="ml-1.5 rounded-full bg-sun px-2 py-0.5 text-xs text-ink">-{saving}%</span>}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {/* Plan gratis */}
        <article className="flex flex-col rounded-3xl bg-white p-6 shadow-sm ring-1 ring-ink/10 sm:p-8">
          <h3 className="text-2xl font-bold text-ink">Gratis</h3>
          <p className="mt-1 text-ink/70">Para probar y hacer tu primera ruta.</p>
          <p className="mt-6 font-heading text-5xl font-extrabold text-ink">0 €</p>
          <p className="text-sm text-ink/60">para siempre</p>
          <ul className="mt-6 flex-1 space-y-3">
            {features.map((f) => (
              <li key={f.label} className={`flex items-center justify-between gap-4 ${f.free ? "" : "text-ink/40"}`}>
                <span>{f.label}</span>
                <Cell value={f.free} />
              </li>
            ))}
          </ul>
          <a
            href="#buscador"
            className="mt-8 inline-flex justify-center rounded-full border-2 border-ink px-6 py-3 font-semibold text-ink transition hover:bg-ink hover:text-white"
          >
            Empezar gratis
          </a>
        </article>

        {/* Plan premium (destacado) */}
        <article className="relative flex flex-col rounded-3xl bg-ink p-6 text-white shadow-2xl ring-4 ring-sun sm:p-8">
          <span className="absolute -top-3 right-6 inline-flex items-center gap-1 rounded-full bg-sun px-3 py-1 text-xs font-bold text-ink">
            <Crown className="size-3.5" aria-hidden /> El favorito de los mochileros
          </span>
          <h3 className="text-2xl font-bold">Premium</h3>
          <p className="mt-1 text-white/75">Todo lo que necesitas para no dejar de caminar.</p>
          <p className="mt-6 font-heading text-5xl font-extrabold">
            {euro(monthlyEquivalent)}
            <span className="text-lg font-semibold text-white/70"> /mes</span>
          </p>
          <p className="text-sm text-white/70" aria-live="polite">
            {billing === "anual" ? `${euro(PRICES.anual)} al año · ahorras un ${saving}%` : "Facturado cada mes · cancela cuando quieras"}
          </p>
          <ul className="mt-6 flex-1 space-y-3">
            {features.map((f) => (
              <li key={f.label} className="flex items-center justify-between gap-4">
                <span>{f.label}</span>
                <Cell value={f.premium} highlight />
              </li>
            ))}
          </ul>
          <a
            href="#"
            className="mt-8 inline-flex justify-center rounded-full bg-orange px-6 py-3 font-heading text-lg font-bold text-ink shadow-lg shadow-orange/30 transition hover:brightness-105 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-sun"
          >
            Hazte Premium
          </a>
          <p className="mt-3 text-center text-xs text-white/60">7 días gratis · sin permanencia</p>
        </article>
      </div>

      <p className="mt-4 text-xs text-ink/60">Precios orientativos, pendientes de definir.</p>
    </section>
  )
}
