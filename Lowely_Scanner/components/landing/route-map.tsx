/**
 * Mini mapa esquemático de una ruta circular por etapas.
 * No es un mapa real: coloca las etapas alrededor de un óvalo irregular
 * (siempre igual para la misma semilla). Línea continua = a pie/bici,
 * línea discontinua = tramo en transporte.
 */

type MapStage = { n: number; jump?: unknown }

const W = 320
const H = 220

function seeded(seed: number) {
  let s = seed % 2147483647 || 1
  return () => (s = (s * 16807) % 2147483647) / 2147483647
}

export function RouteMap({
  origin,
  stages,
  seed,
  className = "",
}: {
  origin: string
  stages: MapStage[]
  seed: number
  className?: string
}) {
  const rnd = seeded(seed)
  const cx = W / 2
  const cy = H / 2 + 6
  const start = rnd() * Math.PI * 2

  // Un punto por final de etapa; el último coincide con la salida (ruta circular)
  const points = stages.map((_, i) => {
    const angle = start + ((i + 1) / stages.length) * Math.PI * 2
    const r = 0.75 + rnd() * 0.25
    return { x: cx + Math.cos(angle) * 120 * r, y: cy + Math.sin(angle) * 72 * r }
  })
  const home = { x: cx + Math.cos(start) * 115, y: cy + Math.sin(start) * 70 }
  points[points.length - 1] = home

  // Segmentos curvos entre puntos consecutivos
  const segments = points.map((p, i) => {
    const prev = i === 0 ? home : points[i - 1]
    const mx = (prev.x + p.x) / 2 + (rnd() - 0.5) * 30
    const my = (prev.y + p.y) / 2 + (rnd() - 0.5) * 30
    return { d: `M ${prev.x} ${prev.y} Q ${mx} ${my} ${p.x} ${p.y}`, jump: !!stages[i].jump }
  })

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Esquema de la ruta circular de ${stages.length} etapas desde ${origin}`}
      className={`h-auto w-full rounded-2xl bg-sky/30 ${className}`}
    >
      <defs>
        <pattern id={`grid-${seed}`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#219EBC" strokeOpacity="0.15" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width={W} height={H} fill={`url(#grid-${seed})`} />

      {/* Manchas de "terreno" decorativas */}
      <g fill="#8ECAE6" fillOpacity="0.45">
        <ellipse cx={cx - 60} cy={cy + 20} rx="70" ry="45" />
        <ellipse cx={cx + 50} cy={cy - 25} rx="80" ry="50" />
      </g>

      {segments.map((s, i) =>
        s.jump ? (
          <path key={i} d={s.d} fill="none" stroke="#219EBC" strokeWidth="2.5" strokeDasharray="5 6" strokeLinecap="round" />
        ) : (
          <path key={i} d={s.d} fill="none" stroke="#023047" strokeWidth="3" strokeLinecap="round" />
        )
      )}

      {/* Finales de etapa numerados */}
      {points.slice(0, -1).map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r="9" fill="#FFB703" stroke="white" strokeWidth="2" />
          <text x={p.x} y={p.y + 3.5} textAnchor="middle" className="fill-ink text-[10px] font-bold">
            {i + 1}
          </text>
        </g>
      ))}

      {/* Salida y llegada */}
      <circle cx={home.x} cy={home.y} r="10" fill="#FB8500" stroke="white" strokeWidth="3" />
      <text
        x={home.x + (home.x > cx ? -14 : 14)}
        y={home.y + (home.y > cy ? 24 : -14)}
        textAnchor={home.x > cx ? "end" : "start"}
        className="fill-ink text-[11px] font-bold"
      >
        Salida y llegada: {origin}
      </text>
    </svg>
  )
}
