/**
 * Datos de identidad del sitio. Una sola fuente para metadatos, JSON-LD,
 * llms.txt, sitemap, robots y las versiones Markdown de las páginas.
 */

export const SITE = {
  name: "Lowely Scanner",
  /** URL pública de producción (sin barra final) */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://lowelyscanner.vercel.app").replace(/\/$/, ""),
  tagline: "Dinos cuánto tienes. Te decimos hasta dónde llegas.",
  description:
    "Lowely Scanner es un generador de rutas por etapas para mochileros y viajeros jóvenes: pones tu presupuesto y tu punto de salida y te genera la ruta circular más larga que puedes pagar, con el desglose de gastos.",
  /** Términos de producto (aparecen en la página): meta keywords y JSON-LD */
  keywords: [
    "generador de rutas por etapas",
    "rutas para mochileros",
    "viajar con poco presupuesto",
    "rutas circulares a pie o en bici",
    "planificador de viajes low cost",
  ],
  /** ⚠️ Email facilitado por el usuario; revisar la ortografía del dominio */
  email: "contacto@lowleyscanner.com",
  repo: "https://github.com/adriapardos-dot/LANDING_PROYECTO",
  locale: "es_ES",
  lang: "es",
} as const

/** Páginas indexables: sitemap, versiones Markdown y enlaces del footer */
export const PAGES = [
  { path: "/", title: "Inicio" },
  { path: "/sobre-nosotros", title: "Sobre nosotros" },
  { path: "/contacto", title: "Contacto" },
  { path: "/privacidad", title: "Privacidad" },
] as const

export const absoluteUrl = (path: string) => `${SITE.url}${path === "/" ? "" : path}`
