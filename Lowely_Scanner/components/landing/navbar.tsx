"use client"

import { useEffect, useState, useSyncExternalStore } from "react"
import { LogIn, LogOut, Menu, UserRound, X } from "lucide-react"

import { useDockVisibility } from "@/hooks/use-dock-visibility"
import { getSessionSnapshot, logout, parseSession, subscribeSession } from "@/lib/auth-demo"
import { Logo } from "./logo"

// Rutas absolutas ("/#...") para que funcionen también desde las páginas de información
const links = [
  { href: "/#como-funciona", label: "Cómo funciona" },
  { href: "/#retos", label: "Retos" },
  { href: "/#premium", label: "Premium" },
  { href: "/#opiniones", label: "Opiniones" },
  { href: "/#faq", label: "FAQ" },
]

const loginClass =
  "items-center gap-1.5 rounded-full border-2 border-sky px-4 py-1.5 text-sm font-semibold text-sky transition hover:bg-sky hover:text-ink"

/** 1. NAVBAR — fija arriba; en móvil los enlaces van en un menú desplegable.
 *  Se turna con el dock flotante (floating-dock.tsx): al bajar más allá del
 *  buscador el header sube y se esconde, y el dock (con el logo) toma el relevo. */
export function Navbar() {
  const [open, setOpen] = useState(false)
  const hidden = useDockVisibility()

  // Usuario con sesión iniciada (en el servidor no hay localStorage → null)
  const user = parseSession(useSyncExternalStore(subscribeSession, getSessionSnapshot, () => null))
  const firstName = user?.name.split(" ")[0]

  function handleLogout() {
    logout()
    window.location.replace("/")
  }

  // Cerrar el menú con Escape
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <header
      inert={hidden}
      className={`sticky top-0 z-50 bg-ink text-white shadow-md transition-transform duration-300 ease-out motion-reduce:transition-none ${
        hidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <nav aria-label="Principal" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Logo />

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="rounded-full px-4 py-2 text-sm font-medium text-white/80 transition hover:bg-white/10 hover:text-white">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          {firstName && (
            <span className="hidden items-center gap-1.5 text-sm font-medium text-white/85 lg:inline-flex">
              <UserRound className="size-4" aria-hidden /> Hola, {firstName}
            </span>
          )}
          {user ? (
            <button type="button" onClick={handleLogout} className={`hidden sm:inline-flex ${loginClass}`}>
              <LogOut className="size-4" aria-hidden /> Cerrar sesión
            </button>
          ) : (
            <a href="/acceso" className={`hidden sm:inline-flex ${loginClass}`}>
              <LogIn className="size-4" aria-hidden /> Iniciar sesión
            </a>
          )}
          <button
            type="button"
            className="rounded-full p-2 hover:bg-white/10 md:hidden"
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </nav>

      {/* Menú móvil */}
      <div id="menu-movil" hidden={!open} className="border-t border-white/10 md:hidden">
        <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 font-medium hover:bg-white/10">
                {l.label}
              </a>
            </li>
          ))}
          <li className="mt-2 border-t border-white/10 pt-3">
            {user ? (
              <>
                <p className="px-3 pb-2 text-sm text-white/75">Sesión iniciada como {firstName}</p>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-sky px-3 py-2.5 font-semibold text-sky"
                >
                  <LogOut className="size-4" aria-hidden /> Cerrar sesión
                </button>
              </>
            ) : (
              <a
                href="/acceso"
                className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-sky px-3 py-2.5 font-semibold text-sky"
              >
                <LogIn className="size-4" aria-hidden /> Iniciar sesión
              </a>
            )}
          </li>
        </ul>
      </div>
    </header>
  )
}
