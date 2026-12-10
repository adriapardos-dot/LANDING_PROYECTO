/** Cabecera común de sección: antetítulo pequeño + título + subtítulo opcional */
export function SectionHeading({
  id,
  eyebrow,
  title,
  subtitle,
  light = false,
}: {
  id: string
  eyebrow?: string
  title: string
  subtitle?: string
  /** true sobre fondos oscuros */
  light?: boolean
}) {
  return (
    <div className="max-w-2xl">
      {eyebrow && (
        <p className={`text-sm font-bold tracking-wider uppercase ${light ? "text-sun" : "text-teal-ink"}`}>{eyebrow}</p>
      )}
      <h2 id={id} className={`mt-1 text-3xl font-extrabold sm:text-4xl ${light ? "text-white" : "text-ink"}`}>
        {title}
      </h2>
      {subtitle && <p className={`mt-2 text-lg ${light ? "text-white/80" : "text-ink/70"}`}>{subtitle}</p>}
    </div>
  )
}
