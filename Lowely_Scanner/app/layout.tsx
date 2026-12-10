import type { Metadata, Viewport } from "next"
import { Inter, Outfit } from "next/font/google"

import "./globals.css"
import { cn } from "@/lib/utils"
import { SITE } from "@/lib/site"

// Inter para el texto corrido, Outfit (redondeada y con carácter) para títulos.
// next/font las sirve desde el propio dominio (sin peticiones a Google) con display: swap.
const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" })
const outfit = Outfit({ subsets: ["latin"], variable: "--font-heading", display: "swap" })

const TITLE = `${SITE.name}: generador de rutas por etapas según tu presupuesto`

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: TITLE, template: `%s · ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: [...SITE.keywords],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: SITE.locale,
    url: "/",
    title: TITLE,
    description: SITE.description,
    // og:image: la genera app/opengraph-image.tsx
  },
  twitter: { card: "summary_large_image", title: TITLE, description: SITE.description },
  robots: { index: true, follow: true },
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
    <html lang={SITE.lang} className={cn("antialiased font-sans", inter.variable, outfit.variable)}>
      <body>{children}</body>
    </html>
  )
}
