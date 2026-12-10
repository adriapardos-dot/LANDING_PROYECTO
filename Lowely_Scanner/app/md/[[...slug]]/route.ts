import { markdownFor, notFoundMarkdown } from "@/lib/markdown"

/**
 * Versión Markdown de las páginas públicas.
 * No se visita directamente: proxy.ts reescribe aquí las peticiones con
 * `Accept: text/markdown` (p. ej. GET / → /md). Rutas desconocidas → 404 en Markdown.
 */

const HEADERS = {
  "Content-Type": "text/markdown; charset=utf-8",
  // La misma URL devuelve HTML o Markdown según Accept: las cachés deben distinguirlas
  Vary: "Accept",
  "Cache-Control": "public, max-age=0, must-revalidate",
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug } = await params
  const pathname = `/${(slug ?? []).join("/")}`
  const body = markdownFor(pathname)

  if (body === null) {
    return new Response(notFoundMarkdown(pathname), { status: 404, headers: HEADERS })
  }
  return new Response(body, { status: 200, headers: HEADERS })
}
