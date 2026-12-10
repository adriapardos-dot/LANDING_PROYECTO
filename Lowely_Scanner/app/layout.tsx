import type { Metadata, Viewport } from "next"
import { Geist_Mono, Inter, Outfit } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"

// Inter para el texto corrido, Outfit (redondeada y con carácter) para títulos
const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })
const outfit = Outfit({ subsets: ["latin"], variable: "--font-heading" })
const fontMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" })

export const metadata: Metadata = {
  title: "Lowely Scanner — Dinos cuánto tienes. Te decimos hasta dónde llegas.",
  description:
    "Pon tu presupuesto y desde dónde sales: Lowely Scanner te arma el viaje que te lleva lo más lejos posible.",
}

export const viewport: Viewport = {
  themeColor: "#023047",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={cn("antialiased font-sans", inter.variable, outfit.variable, fontMono.variable)}
    >
      <body>
        {/* La landing solo tiene diseño claro: fijamos el tema para que el modo oscuro del sistema no la rompa */}
        <ThemeProvider forcedTheme="light">{children}</ThemeProvider>
      </body>
    </html>
  )
}
