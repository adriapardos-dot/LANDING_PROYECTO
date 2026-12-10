/**
 * Negociación de contenido: ¿el cliente prefiere Markdown a HTML?
 *
 * Se leen los valores q de la cabecera Accept (RFC 9110 §12.5.1). Gana Markdown
 * si `text/markdown` tiene q > 0 y su q es mayor o igual que el de `text/html`.
 * Los comodines (`*\/*`, `text/*`) no cuentan como petición de Markdown: un
 * navegador normal (`text/html,...,*\/*;q=0.8`) siempre recibe HTML.
 *
 * Sin dependencias ni alias de rutas para poder probarlo con `node --test`.
 */

function qualityOf(accept: string, mediaType: string): number {
  let best = -1
  for (const part of accept.split(",")) {
    const [type, ...params] = part.trim().toLowerCase().split(";")
    if (type.trim() !== mediaType) continue
    let q = 1
    for (const p of params) {
      const [key, value] = p.trim().split("=")
      if (key === "q") {
        const n = Number(value)
        q = Number.isFinite(n) ? Math.min(Math.max(n, 0), 1) : 0
      }
    }
    best = Math.max(best, q)
  }
  return best // -1 = no aparece
}

export function prefersMarkdown(accept: string | null | undefined): boolean {
  if (!accept) return false
  const md = qualityOf(accept, "text/markdown")
  if (md <= 0) return false
  const html = qualityOf(accept, "text/html")
  return md >= html
}
