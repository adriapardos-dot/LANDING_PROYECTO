import type { Metadata } from "next"
import Link from "next/link"
import { Compass } from "lucide-react"

import { Footer } from "@/components/landing/footer"
import { Navbar } from "@/components/landing/navbar"

/**
 * 404 para rutas que no existen. Next.js responde con estado HTTP 404 real
 * y añade <meta name="robots" content="noindex">. Los agentes que piden
 * Markdown reciben un 404 en Markdown (ver proxy.ts y app/md).
 */

export const metadata: Metadata = {
  title: "Página no encontrada",
  description: "Esta ruta no existe en Lowely Scanner.",
}

export default function NotFound() {
  return (
    <div className="flex min-h-svh flex-col bg-white text-ink">
      <Navbar />
      <main className="mx-auto flex max-w-2xl flex-1 flex-col items-center justify-center px-4 py-20 text-center">
        <span className="flex size-16 items-center justify-center rounded-3xl bg-sky/40 text-ink">
          <Compass className="size-8" aria-hidden />
        </span>
        <p className="mt-6 font-heading text-6xl font-extrabold text-ink">404</p>
        <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">Esta ruta no está en el mapa</h1>
        <p className="mt-3 text-lg text-ink/75">
          La página que buscas no existe o ha cambiado de sitio. Vuelve al inicio y genera una ruta que sí te lleve a algún lado.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-full bg-orange px-6 py-3 font-heading text-lg font-bold text-ink shadow-lg shadow-orange/30 hover:brightness-105"
        >
          Volver al inicio
        </Link>
      </main>
      <Footer />
    </div>
  )
}
