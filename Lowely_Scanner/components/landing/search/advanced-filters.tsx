"use client"

import type { ComponentType } from "react"
import {
  BedDouble,
  Bike,
  Building2,
  BusFront,
  CarFront,
  Footprints,
  Landmark,
  Mountain,
  Sofa,
  TentTree,
  TrainFront,
  Trees,
  Warehouse,
  Waves,
} from "lucide-react"

import {
  ACCOMMODATION_LABELS,
  DURATION_LABELS,
  MOVEMENT_LABELS,
  ROUTE_TYPE_LABELS,
  type Accommodation,
  type Duration,
  type Movement,
  type RouteType,
} from "@/lib/routes"

/* ---------- Estado de los filtros ---------- */

export type Filters = {
  movements: Movement[]
  accommodation: Accommodation
  routeTypes: RouteType[]
  duration: Duration
  pace: number
  group: "solo" | "grupo"
  petFriendly: boolean
  signposted: boolean
}

export const DEFAULT_FILTERS: Filters = {
  movements: ["pie", "bici", "bus"],
  accommodation: "albergue",
  routeTypes: [],
  duration: "escapada",
  pace: 30,
  group: "solo",
  petFriendly: false,
  signposted: true,
}

type Icon = ComponentType<{ className?: string; "aria-hidden"?: boolean }>

const MOVEMENT_ICONS: Record<Movement, Icon> = {
  pie: Footprints,
  bici: Bike,
  bus: BusFront,
  tren: TrainFront,
  blablacar: CarFront,
}
const ACCOMMODATION_ICONS: Record<Accommodation, Icon> = {
  albergue: Warehouse,
  camping: TentTree,
  hostal: BedDouble,
  couchsurfing: Sofa,
}
const ROUTE_TYPE_ICONS: Record<RouteType, Icon> = {
  costa: Waves,
  montana: Mountain,
  rural: Building2,
  naturaleza: Trees,
  cultural: Landmark,
}

/* ---------- Piezas reutilizables ---------- */

/** Pastilla que envuelve un checkbox o radio nativo (accesible por teclado) */
const pill =
  "inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-ink/15 bg-white px-3.5 py-2 text-sm font-medium transition select-none hover:border-teal has-checked:border-ink has-checked:bg-ink has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-teal"

function Group({ legend, hint, children }: { legend: string; hint?: string; children: React.ReactNode }) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2 text-sm font-semibold text-ink">
        {legend} {hint && <span className="font-normal text-ink/75">({hint})</span>}
      </legend>
      <div className="flex flex-wrap gap-2">{children}</div>
    </fieldset>
  )
}

/* ---------- Panel ---------- */

/** 3. FILTROS AVANZADOS — panel controlado por el buscador */
export function AdvancedFilters({
  id,
  filters,
  onChange,
}: {
  id: string
  filters: Filters
  onChange: (next: Filters) => void
}) {
  const set = <K extends keyof Filters>(key: K, value: Filters[K]) => onChange({ ...filters, [key]: value })
  const toggle = <T,>(list: T[], item: T) => (list.includes(item) ? list.filter((x) => x !== item) : [...list, item])

  const paceText = filters.pace < 34 ? "Prioridad: hacer km" : filters.pace < 67 ? "Equilibrado" : "Prioridad: ir tranquilo"

  return (
    <div id={id} className="mt-4 grid gap-6 rounded-2xl bg-sky/20 p-4 sm:p-6 lg:grid-cols-2">
      {/* Cómo te mueves: varios a la vez */}
      <Group legend="Cómo te mueves" hint="puedes combinar">
        {(Object.keys(MOVEMENT_LABELS) as Movement[]).map((m) => {
          const Icon = MOVEMENT_ICONS[m]
          return (
            <label key={m} className={pill}>
              <input
                type="checkbox"
                className="sr-only"
                checked={filters.movements.includes(m)}
                onChange={() => set("movements", toggle(filters.movements, m))}
              />
              <Icon className="size-4" aria-hidden />
              {MOVEMENT_LABELS[m]}
            </label>
          )
        })}
      </Group>

      {/* Dónde duermes: una opción */}
      <Group legend="Dónde duermes">
        {(Object.keys(ACCOMMODATION_LABELS) as Accommodation[]).map((a) => {
          const Icon = ACCOMMODATION_ICONS[a]
          return (
            <label key={a} className={pill}>
              <input
                type="radio"
                name="alojamiento"
                className="sr-only"
                checked={filters.accommodation === a}
                onChange={() => set("accommodation", a)}
              />
              <Icon className="size-4" aria-hidden />
              {ACCOMMODATION_LABELS[a]}
            </label>
          )
        })}
      </Group>

      {/* Tipo de ruta: chips seleccionables (botones con aria-pressed) */}
      <Group legend="Tipo de ruta" hint="si no eliges, vale todo">
        {(Object.keys(ROUTE_TYPE_LABELS) as RouteType[]).map((t) => {
          const Icon = ROUTE_TYPE_ICONS[t]
          const active = filters.routeTypes.includes(t)
          return (
            <button
              key={t}
              type="button"
              aria-pressed={active}
              onClick={() => set("routeTypes", toggle(filters.routeTypes, t))}
              className={`inline-flex items-center gap-2 rounded-full border-2 px-3.5 py-2 text-sm font-medium transition focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-teal ${
                active ? "border-sun bg-sun text-ink" : "border-ink/15 bg-white hover:border-teal"
              }`}
            >
              <Icon className="size-4" aria-hidden />
              {ROUTE_TYPE_LABELS[t]}
            </button>
          )
        })}
      </Group>

      {/* Duración */}
      <Group legend="Duración" hint="si no pones fechas">
        {(Object.keys(DURATION_LABELS) as Duration[]).map((d) => (
          <label key={d} className={pill}>
            <input
              type="radio"
              name="duracion"
              className="sr-only"
              checked={filters.duration === d}
              onChange={() => set("duration", d)}
            />
            {DURATION_LABELS[d]}
          </label>
        ))}
      </Group>

      {/* Ritmo / reparto del presupuesto */}
      <div>
        <label htmlFor="pace" className="mb-2 block text-sm font-semibold text-ink">
          Ritmo y reparto del presupuesto
        </label>
        <input
          id="pace"
          type="range"
          min={0}
          max={100}
          step={1}
          value={filters.pace}
          aria-valuetext={paceText}
          onChange={(e) => set("pace", Number(e.target.value))}
          className="w-full accent-orange"
        />
        <div className="mt-1 flex justify-between text-xs font-medium text-ink/75">
          <span>Más km</span>
          <span className="text-teal-ink">{paceText}</span>
          <span>Más tranquilo</span>
        </div>
      </div>

      {/* Extras */}
      <Group legend="Extras">
        <label className={pill}>
          <input type="radio" name="grupo" className="sr-only" checked={filters.group === "solo"} onChange={() => set("group", "solo")} />
          Voy solo/a
        </label>
        <label className={pill}>
          <input type="radio" name="grupo" className="sr-only" checked={filters.group === "grupo"} onChange={() => set("group", "grupo")} />
          En grupo
        </label>
        <label className={pill}>
          <input type="checkbox" className="sr-only" checked={filters.petFriendly} onChange={(e) => set("petFriendly", e.target.checked)} />
          Voy con perro
        </label>
        <label className={pill}>
          <input type="checkbox" className="sr-only" checked={filters.signposted} onChange={(e) => set("signposted", e.target.checked)} />
          Solo senderos señalizados
        </label>
      </Group>

      <div className="lg:col-span-2">
        <button
          type="button"
          onClick={() => onChange(DEFAULT_FILTERS)}
          className="text-sm font-semibold text-teal-ink underline-offset-4 hover:underline"
        >
          Restablecer filtros
        </button>
      </div>
    </div>
  )
}
