/**
 * Versiones Markdown de las páginas públicas, para agentes de IA que piden
 * `Accept: text/markdown` (ver proxy.ts y app/md/[[...slug]]/route.ts).
 * El contenido sale de lib/content.ts y lib/site.ts, igual que el HTML.
 */

import { CHALLENGES, FAQS, PREMIUM_FEATURES, PREMIUM_PRICES, PRODUCT_INTRO, REASONS, STEPS } from "./content"
import { ABOUT, CONTACT, PRIVACY, type InfoPage } from "./info-pages"
import { SITE, absoluteUrl } from "./site"

const euro = (n: number) => `${n.toLocaleString("es-ES", { minimumFractionDigits: n % 1 ? 2 : 0 })} €`

const footer = () => `---

- Web: ${SITE.url}
- Índice para agentes: ${absoluteUrl("/llms.txt")}
- Mapa del sitio: ${absoluteUrl("/sitemap.xml")}
- Contacto: ${SITE.email}
`

function homeMarkdown() {
  const premiumOnly = PREMIUM_FEATURES.filter((f) => !f.free).map((f) => `- ${f.label}`)
  return `# ${SITE.name}: generador de rutas por etapas según tu presupuesto

> ${SITE.tagline}

${SITE.description}

## Presentación

${PRODUCT_INTRO.map((p) => `**${p.title}.** ${p.text}`).join("\n\n")}

A diferencia de un buscador de vuelos, aquí no eliges destino: cada etapa es un día a pie o en bici, con alojamiento (albergue, camping, hostal o couchsurfing) y, si sobra dinero, algún tramo en bus, tren o BlaBlaCar para llegar más lejos.

## Cómo funciona

${STEPS.map((s, i) => `${i + 1}. **${s.title}.** ${s.text}`).join("\n")}

## Funcionalidades

- Buscador por presupuesto total (de 50 € a 2.000 €), punto de salida, fechas (con opción "soy flexible ±3 días") y número de viajeros (1-6).
- Filtros: cómo te mueves (a pie, bici, bus, tren, BlaBlaCar), dónde duermes, tipo de ruta (costa, montaña, pueblos, naturaleza, cultural), duración, ritmo ("más km" o "más tranquilo"), viajar solo/a o en grupo, con perro, solo senderos señalizados.
- Resultado: kilómetros totales, lista de etapas con distancia y desnivel, mapa esquemático y desglose de gastos (alojamiento, comida, transporte y lo que te sobra).

## Ejemplo

Con 150 € saliendo de Barcelona, a pie con algún tramo en bus y durmiendo en albergues, sale una ruta de costa de 4 etapas y unos 270 km, y aún sobra dinero.

## Retos (rutas tipo)

${CHALLENGES.map((c) => `- **${c.name}** (${c.typeLabel}): con ${euro(c.budget)}, ${c.stages} etapas y ${c.km} km ${c.mode === "bici" ? "en bici" : "a pie"}.`).join("\n")}

## Por qué Lowely Scanner

${REASONS.map((r) => `- **${r.title}.** ${r.text}`).join("\n")}

## Planes

- **Gratis (0 €):** 3 rutas al mes, desglose de gastos y filtros avanzados.
- **Premium (${euro(PREMIUM_PRICES.mensual)}/mes o ${euro(PREMIUM_PRICES.anual)}/año, precios orientativos):** rutas ilimitadas y además:
${premiumOnly.map((l) => `  ${l}`).join("\n")}

## Preguntas frecuentes

${FAQS.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}

## Más información

${[ABOUT, CONTACT, PRIVACY].map((p) => `- [${p.title}](${absoluteUrl(p.path)})`).join("\n")}

${footer()}`
}

function infoMarkdown(page: InfoPage) {
  return `# ${page.title}

${page.intro}

${page.sections.map((s) => `## ${s.heading}\n\n${s.paragraphs.join("\n\n")}`).join("\n\n")}

${footer()}`
}

/** Markdown de una ruta pública, o null si la ruta no existe */
export function markdownFor(pathname: string): string | null {
  const path = pathname.replace(/\/+$/, "") || "/"
  switch (path) {
    case "/":
      return homeMarkdown()
    case ABOUT.path:
    case "/about":
      return infoMarkdown(ABOUT)
    case CONTACT.path:
    case "/contact":
      return infoMarkdown(CONTACT)
    case PRIVACY.path:
    case "/privacy":
      return infoMarkdown(PRIVACY)
    case "/acceso":
      return `# Acceso a ${SITE.name}

Página para crear una cuenta o iniciar sesión. Hace falta una cuenta (gratuita) para generar rutas desde el buscador. El registro es de demostración: los datos se guardan solo en el navegador del usuario (ver la política de privacidad: ${absoluteUrl(PRIVACY.path)}).

${footer()}`
    default:
      return null
  }
}

/** Cuerpo Markdown del 404 */
export function notFoundMarkdown(pathname: string) {
  return `# 404: página no encontrada

La ruta \`${pathname}\` no existe en ${SITE.name}.

Puedes empezar por:

- [Inicio](${SITE.url}): qué es Lowely Scanner y cómo generar una ruta por presupuesto.
- [Índice para agentes (llms.txt)](${absoluteUrl("/llms.txt")}): resumen del sitio y cuándo usarlo.
- [Mapa del sitio](${absoluteUrl("/sitemap.xml")}): todas las páginas públicas.
`
}
