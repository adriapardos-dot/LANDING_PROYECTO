/**
 * Textos de la landing compartidos entre los componentes (HTML), la versión
 * Markdown para agentes (lib/markdown.ts) y los datos estructurados (JSON-LD).
 * Cambiar un texto aquí lo cambia en los tres sitios.
 *
 * Sin iconos ni clases: cada componente decide cómo pintarlos.
 */

/** Presentación del producto: qué es, para quién y qué problema resuelve */
export const PRODUCT_INTRO = [
  {
    title: "Qué es",
    text: "Un generador de rutas por etapas, al estilo del Camino de Santiago. Pones tu presupuesto y tu punto de salida y te traza una ruta circular a pie o en bici, con alojamiento cada noche, que empieza y acaba en tu ciudad.",
  },
  {
    title: "Para quién",
    text: "Para gente joven de 18 a 25 años y mochileros con más ganas que dinero, que viajan solos o en grupo y prefieren caminar, pedalear y dormir en albergues antes que comparar vuelos.",
  },
  {
    title: "Qué problema resuelve",
    text: "Planificar un viaje barato obliga a sumar a mano transporte, alojamiento, comida y la vuelta. Nosotros lo calculamos todo junto y te decimos cuántos kilómetros caben en tu bolsillo, sin costes ocultos.",
  },
] as const

export const STEPS = [
  { title: "Pon tu presupuesto", text: "Dinos cuánto tienes y desde dónde quieres salir." },
  { title: "Elige tus filtros", text: "A pie o en bici, albergue o camping, costa o montaña... o déjalo abierto." },
  {
    title: "Recibe tu ruta por etapas",
    text: "Te generamos la ruta más larga que puedes pagar, etapa a etapa y con el desglose de gastos.",
  },
] as const

export const REASONS = [
  { title: "Pensado para presupuestos ajustados", text: "Desde 50 €. Aquí nadie te juzga." },
  {
    title: "Combina caminar, bici y transporte",
    text: "Si te sobra presupuesto, metemos un tramo en bus o tren para que llegues más lejos.",
  },
  { title: "Sin costes ocultos", text: "Rutas circulares: no hay billete de vuelta que se te olvide sumar." },
  { title: "Hecho por y para gente joven", text: "Lo hemos montado pensando en cómo viajamos de verdad." },
] as const

export type ChallengeType = "costa" | "pueblos" | "montana" | "naturaleza" | "cultural"

export type Challenge = {
  budget: number
  name: string
  type: ChallengeType
  typeLabel: string
  mode: "pie" | "bici"
  stages: number
  km: number
}

export const CHALLENGES: readonly Challenge[] = [
  { budget: 90, name: "Senda Azul", type: "costa", typeLabel: "Costa", mode: "pie", stages: 3, km: 64 },
  { budget: 150, name: "Camino de los Pueblos", type: "pueblos", typeLabel: "Pueblos", mode: "pie", stages: 5, km: 112 },
  { budget: 220, name: "Travesía de las Cumbres", type: "montana", typeLabel: "Montaña", mode: "bici", stages: 4, km: 236 },
  { budget: 300, name: "Ruta de los Bosques", type: "naturaleza", typeLabel: "Naturaleza", mode: "pie", stages: 7, km: 168 },
  { budget: 380, name: "Ruta de los Faros", type: "costa", typeLabel: "Costa", mode: "bici", stages: 6, km: 420 },
  { budget: 450, name: "Camino de la Piedra", type: "cultural", typeLabel: "Cultural", mode: "pie", stages: 10, km: 245 },
]

export const FAQS = [
  {
    q: "¿Es gratis?",
    a: "Sí. Generar rutas es gratis (hasta 3 al mes). Si quieres rutas ilimitadas, mapas offline y más, tienes Lowely Premium.",
  },
  {
    q: "¿Incluye el alojamiento?",
    a: "Sí. Cada etapa termina en un sitio para dormir (albergue, camping, hostal o couchsurfing) y su precio entra en el presupuesto, junto con la comida y los tramos en transporte.",
  },
  {
    q: "¿Puedo reservar desde la web?",
    a: "Todavía no. De momento te enseñamos la ruta y el desglose, y te llevamos a cada web para reservar.",
  },
  {
    q: "¿Por qué las rutas son circulares?",
    a: "Para que acabes donde empezaste y no tengas que pagar la vuelta aparte. Así el presupuesto es de verdad todo lo que gastas.",
  },
  {
    q: "¿Sirve para viajar solo/a?",
    a: "Claro. En los filtros puedes elegir si vas solo/a o en grupo, y ajustamos el alojamiento y el transporte.",
  },
  {
    q: "¿Qué incluye Premium y puedo cancelarlo?",
    a: "Rutas ilimitadas, mapas offline, archivo GPX, alertas de precio de albergues y rutas en grupo. Puedes cancelarlo cuando quieras desde tu perfil.",
  },
] as const

/** Precios orientativos de Premium (pendientes de definir) */
export const PREMIUM_PRICES = { mensual: 3.99, anual: 29.99 } as const

export const PREMIUM_FEATURES: readonly { label: string; free: boolean | string; premium: boolean | string }[] = [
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
