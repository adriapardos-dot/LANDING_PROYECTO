/**
 * Generador de rutas por etapas de Lowely Scanner (estilo Camino de Santiago).
 *
 * No hay destino: el usuario sale de un punto y el generador traza una ruta
 * CIRCULAR por etapas (una por día) que vuelve al inicio, con el máximo de km
 * que permite el presupuesto. Así no hay billete de vuelta ni costes escondidos.
 *
 * Todo es simulado (precios, km por día, nombres de etapa). Cuando haya datos
 * reales, basta con sustituir `generateRoute` manteniendo la misma firma.
 */

/* ---------- Tipos ---------- */

export type Movement = "pie" | "bici" | "bus" | "tren" | "blablacar"
export type Accommodation = "albergue" | "camping" | "hostal" | "couchsurfing"
export type RouteType = "costa" | "montana" | "rural" | "naturaleza" | "cultural"
export type Duration = "escapada" | "semana" | "larga"

export type RouteRequest = {
  budget: number
  origin: string
  travellers: number
  /** Días de ruta = etapas */
  days: number
  /** Fechas flexibles (+/- 3 días): albergues entre semana, algo más baratos */
  flexible: boolean
  movements: Movement[]
  accommodation: Accommodation
  routeTypes: RouteType[]
  /** 0 = máximo de km, 100 = ritmo tranquilo y más comodidad */
  pace: number
  group: "solo" | "grupo"
  petFriendly: boolean
  signposted: boolean
}

export type Stage = {
  n: number
  title: string
  /** km hechos andando o en bici */
  km: number
  ascent: number
  /** Tramo opcional en transporte para avanzar más rápido */
  jump?: { mode: Movement; km: number }
}

export type RouteResult = {
  name: string
  origin: string
  type: RouteType
  mainMode: "pie" | "bici"
  days: number
  totalKm: number
  stages: Stage[]
  tags: string[]
  /** Costes totales del grupo */
  lodgingCost: number
  foodCost: number
  transportCost: number
  leftover: number
  /** Semilla para dibujar siempre el mismo mapa para la misma ruta */
  seed: number
}

/* ---------- Catálogos para la interfaz ---------- */

export const MOVEMENT_LABELS: Record<Movement, string> = {
  pie: "A pie",
  bici: "En bici",
  bus: "Bus",
  tren: "Tren",
  blablacar: "BlaBlaCar",
}

export const ACCOMMODATION_LABELS: Record<Accommodation, string> = {
  albergue: "Albergue",
  camping: "Camping",
  hostal: "Hostal",
  couchsurfing: "Couchsurfing",
}

export const ROUTE_TYPE_LABELS: Record<RouteType, string> = {
  costa: "Costa",
  montana: "Montaña",
  rural: "Pueblos",
  naturaleza: "Naturaleza",
  cultural: "Cultural",
}

export const DURATION_LABELS: Record<Duration, string> = {
  escapada: "Escapada (2-3 días)",
  semana: "Una semana",
  larga: "Más de una semana",
}

/** Días por defecto para cada duración, si no se han elegido fechas */
export const DURATION_DAYS: Record<Duration, number> = {
  escapada: 3,
  semana: 7,
  larga: 12,
}

/** Sugerencias para el autocompletado del punto de salida (se acepta cualquier texto) */
export const ORIGIN_SUGGESTIONS = [
  "Madrid", "Barcelona", "Valencia", "Sevilla", "Bilbao", "Málaga", "Zaragoza", "Granada",
  "Alicante", "Valladolid", "Santiago de Compostela", "Oviedo", "Pamplona", "León",
  "Salamanca", "Burgos", "Logroño", "Santander", "San Sebastián", "Girona", "Cáceres",
]

/* ---------- Reglas simuladas ---------- */

/** km por día con ritmo máximo / con ritmo tranquilo */
const KM_PER_DAY = { pie: { max: 30, calm: 15 }, bici: { max: 85, calm: 40 } }

/** € por noche y persona */
const LODGING_PER_NIGHT: Record<Accommodation, number> = { albergue: 12, camping: 9, hostal: 22, couchsurfing: 0 }

/** € por km y persona en los tramos con transporte */
const TRANSPORT_PER_KM: Partial<Record<Movement, number>> = { bus: 0.06, tren: 0.09, blablacar: 0.055 }

/** Desnivel positivo típico por etapa (m) según el tipo de ruta */
const ASCENT: Record<RouteType, [number, number]> = {
  costa: [50, 250],
  montana: [600, 1200],
  rural: [150, 400],
  naturaleza: [200, 600],
  cultural: [50, 200],
}

const ROUTE_NAMES: Record<RouteType, string[]> = {
  costa: ["Senda Azul", "Ruta de los Faros", "Camino de las Calas"],
  montana: ["Travesía de las Cumbres", "Ruta de los Collados", "Camino del Refugio"],
  rural: ["Camino de los Pueblos", "Ruta de las Eras", "Senda de los Campanarios"],
  naturaleza: ["Ruta de los Bosques", "Senda del Río", "Camino de los Hayedos"],
  cultural: ["Camino de la Piedra", "Ruta de los Monasterios", "Senda de los Puentes"],
}

const STAGE_TITLES: Record<RouteType, string[]> = {
  costa: ["Acantilados y calas", "Paseo junto al faro", "Dunas y pinares", "Puerto pesquero", "Senda litoral", "Playas vírgenes"],
  montana: ["Subida al collado", "Valle glaciar", "Cresta panorámica", "Bajada entre pinos", "Lagos de altura", "Refugio de montaña"],
  rural: ["Entre viñedos", "Pueblo con albergue", "Campos de cereal", "Molinos y eras", "Plaza mayor", "Caminos de huerta"],
  naturaleza: ["Hayedo encantado", "Ribera del río", "Cascadas escondidas", "Parque natural", "Mirador del cañón", "Bosque de robles"],
  cultural: ["Puente romano", "Monasterio y claustro", "Calzada antigua", "Ermita en el alto", "Casco histórico", "Castillo en ruinas"],
}

/* ---------- Utilidades ---------- */

/** Número pseudoaleatorio reproducible: misma búsqueda → misma ruta */
function seededRandom(seed: number) {
  let s = seed % 2147483647
  if (s <= 0) s += 2147483646
  return () => (s = (s * 16807) % 2147483647) / 2147483647
}

function hash(text: string) {
  let h = 0
  for (const ch of text.toLowerCase()) h = (h * 31 + ch.charCodeAt(0)) | 0
  return Math.abs(h)
}

const pick = <T,>(list: T[], rnd: () => number) => list[Math.floor(rnd() * list.length)]

/* ---------- Generador ---------- */

/** Devuelve la ruta circular más larga que cabe en el presupuesto, o null si no da ni para un día */
export function generateRoute(req: RouteRequest): RouteResult | null {
  const seed = hash(`${req.origin}|${req.budget}|${req.routeTypes.join()}|${req.days}`) + 1
  const rnd = seededRandom(seed)
  const calm = req.pace / 100

  // Medio principal: la bici hace más km, salvo que se pida ritmo tranquilo y también se acepte ir a pie
  const canWalk = req.movements.includes("pie")
  const canBike = req.movements.includes("bici")
  const mainMode: "pie" | "bici" = canBike && !(canWalk && calm > 0.7) ? "bici" : "pie"

  // Coste diario por persona
  const groupFactor = req.group === "grupo" && req.travellers > 1 ? 0.9 : 1
  const flexFactor = req.flexible ? 0.93 : 1
  const lodging = LODGING_PER_NIGHT[req.accommodation] * (1 + calm * 0.5) * groupFactor * flexFactor
  const food = 14 + calm * 8 + (mainMode === "bici" ? 6 : 0) // con bici: alquiler/mantenimiento
  const daily = lodging + food

  const budgetPerPerson = req.budget / req.travellers
  const days = Math.min(req.days, Math.floor(budgetPerPerson / daily))
  if (days < 1) return null

  // Lo que sobra se puede invertir en tramos de transporte para recorrer más (si se permiten)
  let leftoverPP = budgetPerPerson - days * daily
  const motorModes = req.movements.filter((m): m is Movement => m in TRANSPORT_PER_KM)
  const cheapestMotor = motorModes.sort((a, b) => TRANSPORT_PER_KM[a]! - TRANSPORT_PER_KM[b]!)[0]

  let jumpKmTotal = 0
  let transportPP = 0
  if (cheapestMotor && days > 1) {
    const jumpBudget = leftoverPP * (1 - calm) * 0.7
    jumpKmTotal = Math.min(Math.floor(jumpBudget / TRANSPORT_PER_KM[cheapestMotor]!), (days - 1) * 150)
    if (jumpKmTotal < 30) jumpKmTotal = 0
    transportPP = jumpKmTotal * TRANSPORT_PER_KM[cheapestMotor]!
    leftoverPP -= transportPP
  }

  // Tipo de ruta: uno de los elegidos, o cualquiera si no se eligió ninguno
  const types = req.routeTypes.length > 0 ? req.routeTypes : (Object.keys(ROUTE_TYPE_LABELS) as RouteType[])
  const type = pick(types, rnd)

  // Etapas: una por día, con km variables alrededor de la media según el ritmo
  const speed = KM_PER_DAY[mainMode]
  const baseKm = speed.max - (speed.max - speed.calm) * calm
  const jumps = jumpKmTotal > 0 ? Math.min(days - 1, Math.ceil(jumpKmTotal / 150)) : 0
  const titles = [...STAGE_TITLES[type]].sort(() => rnd() - 0.5)
  const [minAscent, maxAscent] = ASCENT[type]

  const stages: Stage[] = Array.from({ length: days }, (_, i) => {
    const km = Math.round(baseKm * (0.8 + rnd() * 0.4) * (type === "montana" ? 0.8 : 1))
    const stage: Stage = {
      n: i + 1,
      title: titles[i % titles.length],
      km,
      ascent: Math.round((minAscent + rnd() * (maxAscent - minAscent)) / 10) * 10,
    }
    // Los tramos en transporte se reparten en las etapas centrales
    if (jumps > 0 && i > 0 && i <= jumps) {
      stage.jump = { mode: cheapestMotor!, km: Math.round(jumpKmTotal / jumps) }
    }
    return stage
  })

  const totalKm = stages.reduce((sum, s) => sum + s.km + (s.jump?.km ?? 0), 0)

  const tags = ["Circular"]
  if (req.signposted) tags.push("Señalizada")
  if (req.petFriendly) tags.push("Apta para perros")
  if (req.flexible) tags.push("Fechas flexibles")

  return {
    name: pick(ROUTE_NAMES[type], rnd),
    origin: req.origin.trim(),
    type,
    mainMode,
    days,
    totalKm,
    stages,
    tags,
    lodgingCost: Math.round(lodging * days * req.travellers),
    foodCost: Math.round(food * days * req.travellers),
    transportCost: Math.round(transportPP * req.travellers),
    leftover: Math.max(0, Math.floor(leftoverPP * req.travellers)),
    seed,
  }
}
