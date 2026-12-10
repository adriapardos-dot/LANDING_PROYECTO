import { Mail } from "lucide-react"

import { SITE } from "@/lib/site"
import { Logo } from "./logo"

const links = [
  { href: "/sobre-nosotros", label: "Sobre nosotros" },
  { href: "/contacto", label: "Contacto" },
  { href: "/#premium", label: "Premium" },
  { href: "/privacidad", label: "Privacidad y cookies" },
  { href: "/llms.txt", label: "Para agentes de IA" },
  { href: "/sitemap.xml", label: "Mapa del sitio" },
]

/** 11. FOOTER — identidad, navegación y contacto */
export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 md:flex-row md:items-start md:justify-between">
        <div>
          <Logo />
          <p className="mt-3 max-w-xs text-sm text-white/75">{SITE.tagline}</p>
          <p className="mt-2 max-w-xs text-sm text-white/75">
            Rutas por etapas a pie o en bici para mochileros con presupuesto ajustado.
          </p>
        </div>

        <nav aria-label="Pie de página">
          <ul className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-white/80 hover:text-sun">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="flex gap-2" aria-label="Contacto y código">
          <li>
            <a
              href={`mailto:${SITE.email}`}
              aria-label={`Escríbenos a ${SITE.email}`}
              className="flex size-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-sun hover:text-ink"
            >
              <Mail className="size-5" aria-hidden />
            </a>
          </li>
          <li>
            <a
              href={SITE.repo}
              aria-label="Código fuente en GitHub"
              className="flex size-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-sun hover:text-ink"
            >
              {/* Logo de GitHub (lucide no incluye logos de marcas) */}
              <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden>
                <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
              </svg>
            </a>
          </li>
        </ul>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-5 text-center text-xs text-white/75 md:text-left">Proyecto de DAW · 2026</p>
      </div>
    </footer>
  )
}
