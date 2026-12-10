import type { MetadataRoute } from "next"

import { SITE } from "@/lib/site"

/**
 * /robots.txt — política de rastreo.
 * Se permite todo a todos los rastreadores (buscadores y agentes de IA),
 * salvo /md/ (copia interna en Markdown que se sirve en la misma URL de cada
 * página mediante negociación de contenido) y /acceso (formulario de login).
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/md/", "/acceso"] }],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  }
}
