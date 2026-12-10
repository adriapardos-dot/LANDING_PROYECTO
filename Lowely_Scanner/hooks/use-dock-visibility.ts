"use client"

import { useEffect, useState } from "react"

/**
 * ¿Toca mostrar el dock flotante? Sí cuando ya no se ve el buscador (#buscador)
 * y todavía no se ve el footer. El header usa lo mismo, al revés:
 * header y dock se turnan para que solo haya una navegación a la vez.
 */
export function useDockVisibility() {
  const [heroVisible, setHeroVisible] = useState(true)
  const [footerVisible, setFooterVisible] = useState(false)

  useEffect(() => {
    const hero = document.getElementById("buscador")
    const footer = document.querySelector("footer")
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === hero) setHeroVisible(entry.isIntersecting)
        if (entry.target === footer) setFooterVisible(entry.isIntersecting)
      }
    })
    if (hero) observer.observe(hero)
    if (footer) observer.observe(footer)
    return () => observer.disconnect()
  }, [])

  return !heroVisible && !footerVisible
}
