import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // No anunciar la tecnología del servidor (cabecera X-Powered-By)
  poweredByHeader: false,

  // Probado y descartado: experimental.inlineCss. Next mete el CSS en el <head> pero también
  // lo repite dentro del payload RSC: el HTML pasa de 28 KB a 60 KB (gzip) y el LCP móvil no mejora.

  // Alias en inglés de las páginas de confianza (algunos agentes los buscan ahí).
  // Rewrite (no redirect): misma página, y su canonical apunta a la URL en español.
  async rewrites() {
    return [
      { source: "/about", destination: "/sobre-nosotros" },
      { source: "/contact", destination: "/contacto" },
      { source: "/privacy", destination: "/privacidad" },
    ]
  },
}

export default nextConfig
