/**
 * Ruta interna a la que volver tras iniciar sesión (?volver=...).
 * Solo se aceptan rutas del propio sitio para evitar redirecciones abiertas
 * (p. ej. "//evil.com" o "https://evil.com" → "/").
 */
export function safeReturnPath(value: string | null | undefined): string {
  if (!value || !value.startsWith("/") || value.startsWith("//") || value.startsWith("/\\")) return "/"
  return value
}
