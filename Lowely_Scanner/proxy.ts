import { NextResponse, type NextRequest } from "next/server"

import { prefersMarkdown } from "@/lib/negotiate"
import { safeReturnPath } from "@/lib/return-path"

/**
 * Proxy (antes "middleware"). Solo se ejecuta en dos casos (ver `matcher`),
 * así que las visitas normales a la web no pasan por aquí y no pagan su coste:
 *
 * 1. Peticiones que piden Markdown (`Accept: text/markdown`, agentes de IA):
 *    se reescriben a /md/... que devuelve la página en Markdown, o un 404
 *    en Markdown si la ruta no existe.
 * 2. /acceso con sesión iniciada: no tiene sentido ver el login → se vuelve a
 *    la página indicada en ?volver= (o a la home).
 *
 * La home es pública: el login solo se pide al usar el buscador o Premium.
 */

const SESSION_COOKIE = "lowely_session" // igual que en lib/auth-demo.ts

/** Rutas que nunca se negocian (archivos, imágenes, endpoints de máquina) */
function isAsset(pathname: string) {
  return (
    pathname.startsWith("/md") ||
    pathname.startsWith("/_next") ||
    pathname.startsWith("/opengraph-image") ||
    /\.[a-z0-9]+$/i.test(pathname) // robots.txt, sitemap.xml, llms.txt, favicon.ico...
  )
}

export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl

  if (prefersMarkdown(request.headers.get("accept")) && !isAsset(pathname)) {
    const url = request.nextUrl.clone()
    url.pathname = pathname === "/" ? "/md" : `/md${pathname}`
    return NextResponse.rewrite(url)
  }

  if (pathname === "/acceso" && request.cookies.has(SESSION_COOKIE)) {
    return NextResponse.redirect(new URL(safeReturnPath(searchParams.get("volver")), request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    "/acceso",
    {
      source: "/((?!_next/static|_next/image|favicon.ico).*)",
      has: [{ type: "header", key: "accept", value: "(.*)text/markdown(.*)" }],
    },
  ],
}
