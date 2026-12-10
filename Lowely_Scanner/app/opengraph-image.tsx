import { ImageResponse } from "next/og"

import { SITE } from "@/lib/site"

/** Imagen para compartir en redes (og:image), generada en el build con la paleta de la marca */

export const alt = `${SITE.name}: ${SITE.tagline}`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#023047",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 44, fontWeight: 700 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 20,
              background: "#FB8500",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 48,
              fontWeight: 800,
              color: "#023047",
            }}
          >
            L
          </div>
          <span>
            Lowely <span style={{ color: "#FFB703", marginLeft: 12 }}>Scanner</span>
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.05 }}>Dinos cuánto tienes.</div>
          <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.05, color: "#FFB703" }}>
            Te decimos hasta dónde llegas.
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 30, color: "#8ECAE6" }}>
          Rutas por etapas a pie o en bici según tu presupuesto
        </div>
      </div>
    ),
    size
  )
}
