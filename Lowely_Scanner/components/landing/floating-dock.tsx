"use client"

import { useSyncExternalStore } from "react"
import { Backpack, CircleHelp, Compass, Crown, LogIn, LogOut, MessageCircle, Search, Trophy } from "lucide-react"

import { useDockVisibility } from "@/hooks/use-dock-visibility"
import { useMediaQuery } from "@/hooks/use-media-query"
import { getSessionSnapshot, logout, parseSession, subscribeSession } from "@/lib/auth-demo"
import { Dock, type DockEntry } from "./dock"

function handleLogout() {
  logout()
  window.location.replace("/")
}

/** Logo · secciones · sesión (como Finder · apps · papelera en el Mac) */
const baseEntries: DockEntry[] = [
  { kind: "link", href: "#", label: "Lowely Scanner · Inicio", icon: Backpack, tone: "brand" },
  { kind: "separator" },
  { kind: "link", href: "#buscador", label: "Buscador", icon: Search },
  { kind: "link", href: "#como-funciona", label: "Cómo funciona", icon: Compass },
  { kind: "link", href: "#retos", label: "Retos", icon: Trophy },
  { kind: "link", href: "#premium", label: "Premium", icon: Crown },
  { kind: "link", href: "#opiniones", label: "Opiniones", icon: MessageCircle },
  { kind: "link", href: "#faq", label: "FAQ", icon: CircleHelp },
  { kind: "separator" },
]

const logoutEntry: DockEntry = { kind: "button", label: "Cerrar sesión", icon: LogOut, onSelect: handleLogout }
const loginEntry: DockEntry = { kind: "link", href: "/acceso", label: "Iniciar sesión", icon: LogIn }

/**
 * Dock flotante abajo en el centro. Se turna con el header (ver navbar.tsx):
 * aparece cuando ya no se ve el buscador y se esconde al llegar al footer.
 * Cuando está oculto es `inert` (ni foco ni clics).
 */
export function FloatingDock() {
  const visible = useDockVisibility()
  const loggedIn = parseSession(useSyncExternalStore(subscribeSession, getSessionSnapshot, () => null)) !== null
  const entries = [...baseEntries, loggedIn ? logoutEntry : loginEntry]
  const isDesktop = useMediaQuery("(min-width: 768px)", true)
  const isTiny = useMediaQuery("(max-width: 380px)")

  return (
    <div
      inert={!visible}
      className={`fixed bottom-4 left-1/2 z-40 -translate-x-1/2 transition-all duration-300 ease-out motion-reduce:transition-none ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <Dock
        entries={entries}
        itemSize={isDesktop ? 44 : isTiny ? 28 : 32}
        magnification={1.6}
        label="Navegación rápida"
      />
    </div>
  )
}
