import { Backpack } from "lucide-react"

/** Logo provisional: icono de mochila + nombre. `compact` muestra solo el icono (móvil). */
export function Logo({ href = "/", compact = false }: { href?: string; compact?: boolean }) {
  return (
    <a
      href={href}
      aria-label={compact ? "Lowely Scanner, inicio" : undefined}
      className="relative flex w-fit shrink-0 items-center gap-2 rounded-full font-heading text-lg font-bold tracking-tight"
    >
      <span className="flex size-9 items-center justify-center rounded-2xl bg-orange text-ink">
        <Backpack className="size-5" aria-hidden />
      </span>
      {!compact && (
        <span>
          Lowely <span className="text-sun">Scanner</span>
        </span>
      )}
    </a>
  )
}
