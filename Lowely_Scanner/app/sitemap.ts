import type { MetadataRoute } from "next"

import { PAGES, absoluteUrl } from "@/lib/site"

/** Fecha de la última revisión del contenido (actualizar al cambiar textos) */
const LAST_MODIFIED = new Date("2026-12-10")

/** /sitemap.xml — todas las páginas indexables */
export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((page) => ({
    url: absoluteUrl(page.path),
    lastModified: LAST_MODIFIED,
    changeFrequency: page.path === "/" ? "weekly" : "yearly",
    priority: page.path === "/" ? 1 : 0.5,
  }))
}
