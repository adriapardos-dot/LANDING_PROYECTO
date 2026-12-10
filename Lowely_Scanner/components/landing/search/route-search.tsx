"use client"

import { useEffect, useId, useRef, useState, useSyncExternalStore, type FormEvent } from "react"
import { useRouter } from "next/navigation"
import { CalendarDays, ChevronDown, MapPin, Minus, Plus, Search, SlidersHorizontal, Wallet } from "lucide-react"

import { getSessionSnapshot, parseSession, subscribeSession } from "@/lib/auth-demo"
import { DURATION_DAYS, ORIGIN_SUGGESTIONS, generateRoute, type Duration, type RouteResult } from "@/lib/routes"
import { RouteResultCard } from "../route-result-card"
import { AdvancedFilters, DEFAULT_FILTERS, type Filters } from "./advanced-filters"

const MIN_BUDGET = 50
const MAX_BUDGET = 2000
const MAX_TRAVELLERS = 6

type Errors = { budget?: string; origin?: string; dates?: string; movements?: string }

/** Búsqueda guardada mientras el usuario inicia sesión (sessionStorage: solo esta pestaña) */
const PENDING_KEY = "lowely_pending_search"
type PendingSearch = {
  budget: string
  origin: string
  dateFrom: string
  dateTo: string
  flexible: boolean
  travellers: number
  filters: Filters
}

/** Días de ruta (= etapas): por fechas si las hay, si no por la duración elegida */
function daysFor(dateFrom: string, dateTo: string, duration: Duration) {
  if (dateFrom && dateTo) {
    const diff = (new Date(dateTo).getTime() - new Date(dateFrom).getTime()) / 86_400_000
    return Math.max(Math.round(diff) + 1, 1)
  }
  return DURATION_DAYS[duration]
}

function planFor(p: PendingSearch) {
  return generateRoute({
    budget: Number(p.budget),
    origin: p.origin,
    travellers: p.travellers,
    days: daysFor(p.dateFrom, p.dateTo, p.filters.duration),
    flexible: p.flexible,
    movements: p.filters.movements,
    accommodation: p.filters.accommodation,
    routeTypes: p.filters.routeTypes,
    pace: p.filters.pace,
    group: p.filters.group,
    petFriendly: p.filters.petFriendly,
    signposted: p.filters.signposted,
  })
}

/* Estilos comunes de los campos */
const fieldBox =
  "flex items-center gap-2 rounded-2xl border-2 bg-white px-3 py-2.5 transition focus-within:border-teal"
const inputBase = "w-full min-w-0 bg-transparent text-base text-ink outline-none placeholder:text-ink/40"
const labelBase = "mb-1.5 block text-sm font-semibold text-ink"

const today = () => new Date().toISOString().slice(0, 10)

/** 2. BUSCADOR — presupuesto, salida, fechas y viajeros, con filtros avanzados y resultado */
export function RouteSearch() {
  const ids = useId()
  const router = useRouter()
  const budgetRef = useRef<HTMLInputElement>(null)
  const originRef = useRef<HTMLInputElement>(null)
  const returnRef = useRef<HTMLInputElement>(null)
  const resultRef = useRef<HTMLDivElement>(null)

  // Campos principales
  const [budget, setBudget] = useState("150")
  const [origin, setOrigin] = useState("")
  const [dateFrom, setDateFrom] = useState("")
  const [dateTo, setDateTo] = useState("")
  const [flexible, setFlexible] = useState(false)
  const [travellers, setTravellers] = useState(1)

  // Filtros avanzados
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS)

  // Validación y resultado
  const [errors, setErrors] = useState<Errors>({})
  const [result, setResult] = useState<RouteResult | null | undefined>(undefined) // undefined = aún no se ha buscado
  const [searchedBudget, setSearchedBudget] = useState(0)

  const budgetNumber = Number(budget)
  const sliderValue = Number.isFinite(budgetNumber)
    ? Math.min(Math.max(budgetNumber, MIN_BUDGET), MAX_BUDGET)
    : MIN_BUDGET

  /* ---------- Validación ---------- */
  function validate(): Errors {
    const next: Errors = {}
    if (budget.trim() === "") next.budget = "Dinos cuánto tienes para el viaje."
    else if (!Number.isFinite(budgetNumber) || budgetNumber <= 0) next.budget = "El presupuesto tiene que ser mayor que 0 €."

    if (origin.trim() === "") next.origin = "¿Desde dónde sales?"

    if (dateFrom && dateTo && dateTo < dateFrom) next.dates = "La vuelta no puede ser antes que la ida."

    if (!filters.movements.includes("pie") && !filters.movements.includes("bici"))
      next.movements = "Marca al menos \"A pie\" o \"En bici\" en los filtros: es una ruta por etapas."
    return next
  }

  // ¿Hay sesión? (en el servidor no hay localStorage → null)
  const loggedIn = parseSession(useSyncExternalStore(subscribeSession, getSessionSnapshot, () => null)) !== null

  /** Ejecuta la búsqueda y baja hasta el resultado */
  function showResult(p: PendingSearch) {
    setSearchedBudget(Number(p.budget))
    setResult(planFor(p))
    // Esperar al render y bajar hasta el resultado
    requestAnimationFrame(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }))
  }

  // Al volver de /acceso: recuperar la búsqueda pendiente y lanzarla
  useEffect(() => {
    const raw = sessionStorage.getItem(PENDING_KEY)
    if (!raw || !parseSession(getSessionSnapshot())) return
    sessionStorage.removeItem(PENDING_KEY)
    let pending: PendingSearch
    try {
      pending = JSON.parse(raw)
    } catch {
      return
    }
    // Fuera del render inicial: sincronizamos el formulario con un dato externo (sessionStorage)
    const frame = requestAnimationFrame(() => {
      setBudget(pending.budget)
      setOrigin(pending.origin)
      setDateFrom(pending.dateFrom)
      setDateTo(pending.dateTo)
      setFlexible(pending.flexible)
      setTravellers(pending.travellers)
      setFilters(pending.filters)
      showResult(pending)
    })
    return () => cancelAnimationFrame(frame)
  }, [])

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const found = validate()
    setErrors(found)

    // Llevar el foco al primer campo con error
    if (found.budget) return budgetRef.current?.focus()
    if (found.origin) return originRef.current?.focus()
    if (found.dates) return returnRef.current?.focus()
    if (found.movements) {
      setShowFilters(true)
      return
    }

    const search: PendingSearch = { budget, origin, dateFrom, dateTo, flexible, travellers, filters }

    // Generar rutas requiere cuenta: guardamos la búsqueda y vamos a /acceso
    if (!parseSession(getSessionSnapshot())) {
      sessionStorage.setItem(PENDING_KEY, JSON.stringify(search))
      router.push(`/acceso?volver=${encodeURIComponent("/#buscador")}`)
      return
    }

    showResult(search)
  }

  const errId = (k: keyof Errors) => `${ids}-${k}-error`

  return (
    <div>
      <form
        onSubmit={handleSubmit}
        noValidate
        aria-label="Generar ruta por presupuesto"
        className="rounded-3xl bg-white p-4 text-ink shadow-2xl ring-1 ring-ink/5 sm:p-6"
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {/* Presupuesto: número + slider */}
          <div className="sm:col-span-2 lg:col-span-5">
            <label htmlFor={`${ids}-budget`} className={labelBase}>
              Presupuesto total
            </label>
            <div className={`${fieldBox} ${errors.budget ? "border-red-600" : "border-ink/10"}`}>
              <Wallet className="size-5 shrink-0 text-teal" aria-hidden />
              <input
                ref={budgetRef}
                id={`${ids}-budget`}
                type="number"
                inputMode="numeric"
                min={1}
                step={1}
                required
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                aria-invalid={!!errors.budget}
                aria-describedby={errors.budget ? errId("budget") : undefined}
                className={`${inputBase} font-heading text-2xl font-bold`}
              />
              <span className="font-heading text-2xl font-bold text-ink/75" aria-hidden>
                €
              </span>
            </div>
            <label htmlFor={`${ids}-budget-range`} className="sr-only">
              Ajustar presupuesto entre {MIN_BUDGET} y {MAX_BUDGET} euros
            </label>
            <input
              id={`${ids}-budget-range`}
              type="range"
              min={MIN_BUDGET}
              max={MAX_BUDGET}
              step={10}
              value={sliderValue}
              aria-valuetext={`${sliderValue} euros`}
              onChange={(e) => setBudget(e.target.value)}
              className="mt-3 w-full accent-orange"
            />
            <div className="flex justify-between text-xs text-ink/75" aria-hidden>
              <span>{MIN_BUDGET} €</span>
              <span>{MAX_BUDGET.toLocaleString("es-ES")} €</span>
            </div>
            {errors.budget && (
              <p id={errId("budget")} className="mt-1 text-sm font-medium text-red-700">
                {errors.budget}
              </p>
            )}
          </div>

          {/* Ciudad de salida con autocompletado (datalist nativo) */}
          <div className="lg:col-span-4">
            <label htmlFor={`${ids}-origin`} className={labelBase}>
              Punto de salida
            </label>
            <div className={`${fieldBox} ${errors.origin ? "border-red-600" : "border-ink/10"}`}>
              <MapPin className="size-5 shrink-0 text-teal" aria-hidden />
              <input
                ref={originRef}
                id={`${ids}-origin`}
                list={`${ids}-origins`}
                autoComplete="off"
                placeholder="Ej.: Barcelona"
                required
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                aria-invalid={!!errors.origin}
                aria-describedby={errors.origin ? errId("origin") : undefined}
                className={inputBase}
              />
              <datalist id={`${ids}-origins`}>
                {ORIGIN_SUGGESTIONS.map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>
            </div>
            {errors.origin && (
              <p id={errId("origin")} className="mt-1 text-sm font-medium text-red-700">
                {errors.origin}
              </p>
            )}
          </div>

          {/* Nº de viajeros 1-6 */}
          <fieldset className="lg:col-span-3">
            <legend className={labelBase}>Viajeros</legend>
            <div className={`${fieldBox} justify-between border-ink/10`}>
              <button
                type="button"
                onClick={() => setTravellers((n) => Math.max(1, n - 1))}
                disabled={travellers <= 1}
                aria-label="Quitar un viajero"
                className="rounded-full p-1.5 text-ink hover:bg-sky/40 disabled:opacity-30"
              >
                <Minus className="size-4" />
              </button>
              <span aria-live="polite" className="font-semibold">
                {travellers} {travellers === 1 ? "viajero" : "viajeros"}
              </span>
              <button
                type="button"
                onClick={() => setTravellers((n) => Math.min(MAX_TRAVELLERS, n + 1))}
                disabled={travellers >= MAX_TRAVELLERS}
                aria-label="Añadir un viajero"
                className="rounded-full p-1.5 text-ink hover:bg-sky/40 disabled:opacity-30"
              >
                <Plus className="size-4" />
              </button>
            </div>
          </fieldset>

          {/* Fechas */}
          <div className="lg:col-span-3">
            <label htmlFor={`${ids}-from`} className={labelBase}>
              Empiezo el
            </label>
            <div className={`${fieldBox} border-ink/10`}>
              <CalendarDays className="size-5 shrink-0 text-teal" aria-hidden />
              <input
                id={`${ids}-from`}
                type="date"
                min={today()}
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className={inputBase}
              />
            </div>
          </div>
          <div className="lg:col-span-3">
            <label htmlFor={`${ids}-to`} className={labelBase}>
              Vuelvo el
            </label>
            <div className={`${fieldBox} ${errors.dates ? "border-red-600" : "border-ink/10"}`}>
              <CalendarDays className="size-5 shrink-0 text-teal" aria-hidden />
              <input
                ref={returnRef}
                id={`${ids}-to`}
                type="date"
                min={dateFrom || today()}
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                aria-invalid={!!errors.dates}
                aria-describedby={errors.dates ? errId("dates") : undefined}
                className={inputBase}
              />
            </div>
            {errors.dates && (
              <p id={errId("dates")} className="mt-1 text-sm font-medium text-red-700">
                {errors.dates}
              </p>
            )}
          </div>

          <div className="flex items-end lg:col-span-3">
            <label className="flex cursor-pointer items-center gap-3 rounded-2xl px-1 py-3 text-sm font-medium">
              <input
                type="checkbox"
                checked={flexible}
                onChange={(e) => setFlexible(e.target.checked)}
                className="size-5 accent-orange"
              />
              Soy flexible (+/- 3 días)
            </label>
          </div>

          {/* CTA principal */}
          <div className="flex items-end sm:col-span-2 lg:col-span-3">
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-orange px-6 py-4 font-heading text-lg font-bold text-ink shadow-lg shadow-orange/30 transition hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <Search className="size-5" aria-hidden />
              ¿Hasta dónde llego?
            </button>
          </div>
        </div>

        {!loggedIn && (
          <p className="mt-3 text-sm text-ink/75">
            Generar rutas es gratis con una cuenta: te la pedimos al buscar y vuelves aquí con tu búsqueda.
          </p>
        )}

        {/* Más filtros (desplegable) */}
        <button
          type="button"
          onClick={() => setShowFilters((v) => !v)}
          aria-expanded={showFilters}
          aria-controls={`${ids}-filters`}
          className="mt-4 inline-flex items-center gap-2 rounded-full px-2 py-1 text-sm font-semibold text-teal-ink hover:underline"
        >
          <SlidersHorizontal className="size-4" aria-hidden />
          {showFilters ? "Menos filtros" : "Más filtros"}
          <ChevronDown className={`size-4 transition ${showFilters ? "rotate-180" : ""}`} aria-hidden />
        </button>

        {errors.movements && (
          <p role="alert" className="mt-2 text-sm font-medium text-red-700">
            {errors.movements}
          </p>
        )}

        {showFilters && <AdvancedFilters id={`${ids}-filters`} filters={filters} onChange={setFilters} />}
      </form>

      {/* Resultado (región viva para lectores de pantalla) */}
      <div ref={resultRef} aria-live="polite" className="scroll-mt-24">
        {result && (
          <div className="mt-6">
            <RouteResultCard route={result} budget={searchedBudget} />
            <p className="mt-2 text-center text-xs text-ink/75">Ruta orientativa generada con datos de ejemplo.</p>
          </div>
        )}
        {result === null && (
          <div className="mt-6 rounded-3xl bg-white p-6 text-center text-ink shadow-xl">
            <p className="font-heading text-xl font-bold">Uf, con {searchedBudget} € no da ni para una etapa... todavía.</p>
            <p className="mt-1 text-ink/70">
              Prueba a subir un poco el presupuesto, dormir en camping o probar couchsurfing.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
