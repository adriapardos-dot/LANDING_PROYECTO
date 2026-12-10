import { NextResponse, type NextRequest } from "next/server"

/**
 * Puerta de acceso: nadie ve la web sin haber iniciado sesión o creado cuenta.
 * - Sin sesión → cualquier página redirige a /acceso.
 * - Con sesión → /acceso redirige a la landing.
 *
 * Es una comprobación "optimista" (solo mira que exista la cookie). Con el login
 * de demostración basta; con un backend real habría que verificar la sesión.
 */

const SESSION_COOKIE = "lowely_session" // igual que en lib/auth-demo.ts
const AUTH_PATH = "/acceso"

export function proxy(request: NextRequest) {
  const loggedIn = request.cookies.has(SESSION_COOKIE)
  const onAuthPage = request.nextUrl.pathname === AUTH_PATH

  if (!loggedIn && !onAuthPage) {
    return NextResponse.redirect(new URL(AUTH_PATH, request.url))
  }
  if (loggedIn && onAuthPage) {
    return NextResponse.redirect(new URL("/", request.url))
  }
  return NextResponse.next()
}

export const config = {
  // Todo menos los archivos estáticos (JS/CSS, imágenes, favicon)
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)"],
}
