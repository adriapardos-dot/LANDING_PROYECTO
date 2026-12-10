"use client"

import { useEffect, useRef, useState, type ComponentType, type PointerEvent } from "react"

import { useMediaQuery } from "@/hooks/use-media-query"

/**
 * DOCK — barra de iconos estilo "Dock" del Mac.
 *
 * - Con ratón: los iconos cercanos al puntero se agrandan (caída en coseno).
 *   `placement="bottom"` (por defecto) crece hacia arriba; `"top"`, hacia abajo.
 * - Etiqueta junto al icono al pasar el ratón o al enfocarlo con el teclado.
 * - Punto bajo el icono de la sección que se está viendo (IntersectionObserver).
 * - Sin magnificación en táctil o con "reducir movimiento".
 * Inspirado en el Dock de cojeev.com/ui, programado desde cero con la paleta de Lowely.
 */

type Icon = ComponentType<{ className?: string; "aria-hidden"?: boolean }>

/** Elementos del dock: enlaces a secciones, botones de acción y separadores */
export type DockEntry =
  | {
      kind: "link"
      /** Ancla ("#retos", "#" = arriba del todo) o ruta ("/acceso") */
      href: string
      label: string
      icon: Icon
      /** "brand" = icono de marca (fondo naranja fijo, sin estado activo) */
      tone?: "default" | "brand"
    }
  | { kind: "button"; label: string; icon: Icon; onSelect: () => void }
  | { kind: "separator" }

/** Atajo para las secciones normales */
export type DockItem = Omit<Extract<DockEntry, { kind: "link" }>, "kind">

const GAP = 6 // px entre iconos
const PAD = 6 // px de relleno del cristal

export function Dock({
  entries,
  itemSize = 40,
  magnification = 1.6,
  label = "Secciones",
  placement = "bottom",
}: {
  entries: DockEntry[]
  /** Tamaño base de cada icono en px */
  itemSize?: number
  /** Escala máxima del icono bajo el puntero (1 = sin efecto) */
  magnification?: number
  label?: string
  /** Dónde está el dock en pantalla: decide hacia dónde crecen iconos y etiquetas */
  placement?: "top" | "bottom"
}) {
  const atBottom = placement === "bottom"
  const itemRefs = useRef<(HTMLElement | null)[]>([])
  const frame = useRef(0)
  const [scales, setScales] = useState<number[]>(() => entries.map(() => 1))
  const [hovering, setHovering] = useState(false)
  const active = useActiveSection(entries)

  const fineHover = useMediaQuery("(hover: hover) and (pointer: fine)")
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)")
  const magnify = fineHover && !reducedMotion && magnification > 1

  /* ---------- Magnificación ---------- */

  function handlePointerMove(e: PointerEvent) {
    if (!magnify || e.pointerType !== "mouse") return
    const x = e.clientX
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      const reach = itemSize * 2.4 // distancia a la que el efecto llega a 0
      setScales(
        entries.map((_, i) => {
          const el = itemRefs.current[i]
          if (!el) return 1 // separadores
          const r = el.getBoundingClientRect()
          const d = Math.abs(x - (r.left + r.width / 2))
          if (d >= reach) return 1
          return 1 + (magnification - 1) * ((Math.cos((Math.PI * d) / reach) + 1) / 2)
        })
      )
    })
  }

  function reset() {
    cancelAnimationFrame(frame.current)
    setHovering(false)
    setScales(entries.map(() => 1))
  }

  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  /* ---------- Render ---------- */

  // Ancho base reservado: el dock crece "por encima" sin mover lo de alrededor
  const separators = entries.filter((e) => e.kind === "separator").length
  const icons = entries.length - separators
  const baseWidth = icons * itemSize + separators + (entries.length - 1) * GAP + PAD * 2
  const baseHeight = itemSize + PAD * 2

  const setRef = (i: number) => (el: HTMLElement | null) => {
    itemRefs.current[i] = el
  }

  return (
    <div className="relative shrink-0" style={{ width: baseWidth, height: baseHeight }}>
      <nav
        aria-label={label}
        onPointerEnter={() => setHovering(true)}
        onPointerMove={handlePointerMove}
        onPointerLeave={reset}
        className={`absolute left-1/2 -translate-x-1/2 ${atBottom ? "bottom-0" : "top-0"}`}
      >
        {/* Cristal de fondo: mantiene la altura base aunque los iconos crezcan */}
        <div
          aria-hidden
          className={`absolute inset-x-0 rounded-2xl bg-ink/85 shadow-xl ring-1 ring-white/15 backdrop-blur-md ${atBottom ? "bottom-0" : "top-0"}`}
          style={{ height: baseHeight }}
        />

        <ul className={`relative flex ${atBottom ? "items-end" : "items-start"}`} style={{ gap: GAP, padding: PAD }}>
          {entries.map((entry, i) => {
            if (entry.kind === "separator") {
              return (
                <li
                  key={`sep-${i}`}
                  role="separator"
                  aria-hidden
                  className="w-px bg-white/25"
                  style={{ height: itemSize * 0.6, alignSelf: atBottom ? "flex-end" : "flex-start", marginBlock: itemSize * 0.2 }}
                />
              )
            }

            const Icon = entry.icon
            const size = itemSize * (scales[i] ?? 1)
            const isBrand = entry.kind === "link" && entry.tone === "brand"
            const isActive = entry.kind === "link" && !isBrand && active === entry.href

            const className = `group/item relative flex items-center justify-center rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-sun ${
              isBrand
                ? "bg-orange text-ink"
                : isActive
                  ? "bg-sky text-ink"
                  : "bg-white/10 text-white hover:bg-white/20"
            } ${hovering ? "" : "transition-[width,height] duration-200 ease-out"}`

            const content = (
              <>
                <Icon className="size-[50%]" aria-hidden />
                {/* Etiqueta: al pasar el ratón o enfocar con teclado */}
                <span
                  aria-hidden
                  className={`pointer-events-none absolute left-1/2 -translate-x-1/2 ${atBottom ? "bottom-full mb-2" : "top-full mt-2"} rounded-full bg-white px-2.5 py-1 text-xs font-semibold whitespace-nowrap text-ink opacity-0 shadow-md transition-opacity group-hover/item:opacity-100 group-focus-visible/item:opacity-100`}
                >
                  {entry.label}
                </span>
              </>
            )

            return (
              <li key={entry.label} className="relative">
                {entry.kind === "link" ? (
                  <a
                    ref={setRef(i)}
                    href={entry.href}
                    aria-label={entry.label}
                    aria-current={isActive ? "location" : undefined}
                    className={className}
                    style={{ width: size, height: size }}
                  >
                    {content}
                  </a>
                ) : (
                  <button
                    ref={setRef(i)}
                    type="button"
                    onClick={entry.onSelect}
                    aria-label={entry.label}
                    className={className}
                    style={{ width: size, height: size }}
                  >
                    {content}
                  </button>
                )}

                {/* Punto de "sección activa", como las apps abiertas del Dock */}
                {isActive && (
                  <span aria-hidden className="absolute -bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-sun" />
                )}
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}

/** Devuelve el href de la sección que ocupa el centro de la pantalla */
function useActiveSection(entries: DockEntry[]) {
  const [active, setActive] = useState<string | null>(null)
  const hrefs = entries
    .flatMap((e) => (e.kind === "link" && e.href.startsWith("#") && e.href.length > 1 ? [e.href] : []))
    .join("|")

  useEffect(() => {
    const sections = hrefs
      .split("|")
      .map((h) => document.getElementById(h.slice(1)))
      .filter((el): el is HTMLElement => el !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        }
      },
      // Franja estrecha a media altura: la sección que la cruza es la "activa"
      { rootMargin: "-45% 0px -50% 0px" }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [hrefs])

  return active
}
