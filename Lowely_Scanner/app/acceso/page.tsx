import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

import { AuthPanel } from "@/components/auth/auth-panel"
import { Logo } from "@/components/landing/logo"
// Importación estática: Next.js la publica, genera tamaños optimizados y un placeholder borroso
import fondo from "@/imagenes/montaña_inicio.webp"

export const metadata: Metadata = {
  title: "Acceso",
  description: "Inicia sesión o crea tu cuenta gratuita para generar tu ruta por etapas.",
  alternates: { canonical: "/acceso" },
  // Formulario de login: no aporta nada en los buscadores
  robots: { index: false, follow: true },
}

/**
 * Pantalla de acceso: se llega al pulsar «Iniciar sesión», o al buscar / Premium sin sesión
 * (con ?volver= para regresar después).
 * Foto de fondo a pantalla completa + capa azul translúcida + tarjeta centrada.
 */
export default function AccesoPage() {
  return (
    <div className="relative isolate flex min-h-svh flex-col items-center justify-center px-4 py-10 text-ink">
      {/* Fondo: foto (decorativa, por eso alt vacío) */}
      <Image
        src={fondo}
        alt=""
        fill
        preload
        placeholder="blur"
        sizes="100vw"
        className="-z-20 object-cover object-[center_70%]"
      />
      {/* Capa oscura #171717 al 70 % encima de la foto */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[#171717]/70" />

      {/* Marca sobre el fondo */}
      <header className="mb-6 flex flex-col items-center text-center text-white">
        <Logo href="/" />
        <p className="mt-3 font-heading text-xl font-bold sm:text-2xl">
          Dinos cuánto tienes. <span className="text-sun">Te decimos hasta dónde llegas.</span>
        </p>
      </header>

      {/* Tarjeta centrada con el formulario */}
      <main className="w-full max-w-md rounded-3xl bg-white/95 p-6 shadow-2xl backdrop-blur-sm sm:p-8">
        <AuthPanel />
      </main>

      <Link href="/" className="mt-6 text-sm font-semibold text-white underline-offset-4 hover:underline">
        ← Volver a la web
      </Link>
      <p className="mt-3 text-xs text-white/75">Proyecto de DAW · 2026 · Foto: Radis (Pexels)</p>
    </div>
  )
}
