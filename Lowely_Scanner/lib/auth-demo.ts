/**
 * Autenticación DE DEMOSTRACIÓN (solo navegador).
 *
 * ⚠️ No es seguro para producción: los usuarios se guardan en localStorage
 * y la "sesión" es una cookie que cualquiera puede crear a mano. Sirve para
 * enseñar el flujo (registro → inicio de sesión → acceso a la web) hasta
 * que haya un backend real (p. ej. Auth.js, Supabase o una API propia).
 *
 * Aun así, nunca guardamos la contraseña en claro: guardamos un hash SHA-256.
 */

export const SESSION_COOKIE = "lowely_session"
const USERS_KEY = "lowely_users"
const SESSION_KEY = "lowely_session_user"
const SESSION_DAYS = 30

export type SessionUser = { name: string; email: string }
type StoredUser = SessionUser & { passwordHash: string }

/* ---------- Validaciones compartidas con los formularios ---------- */

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/** Devuelve un mensaje de error o null si la contraseña es válida */
export function passwordProblem(password: string) {
  if (password.length < 8) return "Mínimo 8 caracteres."
  if (!/[a-zA-Z]/.test(password) || !/\d/.test(password)) return "Mezcla letras y números."
  return null
}

/* ---------- Utilidades internas ---------- */

const normalizeEmail = (email: string) => email.trim().toLowerCase()

async function hashPassword(email: string, password: string) {
  // El email hace de "sal" para que dos contraseñas iguales no den el mismo hash
  const data = new TextEncoder().encode(`${normalizeEmail(email)}:${password}`)
  const digest = await crypto.subtle.digest("SHA-256", data)
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("")
}

function readUsers(): StoredUser[] {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) ?? "[]")
  } catch {
    return []
  }
}

function startSession(user: SessionUser) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(user))
  // La cookie es la que lee proxy.ts en el servidor para dejar pasar o redirigir
  document.cookie = `${SESSION_COOKIE}=1; path=/; max-age=${SESSION_DAYS * 86400}; SameSite=Lax`
  notify()
}

/* ---------- API pública ---------- */

export async function register(name: string, email: string, password: string): Promise<SessionUser> {
  const users = readUsers()
  if (users.some((u) => u.email === normalizeEmail(email))) {
    throw new Error("Ya hay una cuenta con ese email. Inicia sesión.")
  }
  const user: StoredUser = {
    name: name.trim(),
    email: normalizeEmail(email),
    passwordHash: await hashPassword(email, password),
  }
  localStorage.setItem(USERS_KEY, JSON.stringify([...users, user]))
  const session = { name: user.name, email: user.email }
  startSession(session)
  return session
}

export async function login(email: string, password: string): Promise<SessionUser> {
  const user = readUsers().find((u) => u.email === normalizeEmail(email))
  // Mismo mensaje en ambos casos para no revelar qué emails existen
  if (!user || user.passwordHash !== (await hashPassword(email, password))) {
    throw new Error("Email o contraseña incorrectos.")
  }
  const session = { name: user.name, email: user.email }
  startSession(session)
  return session
}

export function logout() {
  localStorage.removeItem(SESSION_KEY)
  document.cookie = `${SESSION_COOKIE}=; path=/; max-age=0; SameSite=Lax`
  notify()
}

/* ---------- Suscripción para React (useSyncExternalStore) ---------- */

const listeners = new Set<() => void>()
function notify() {
  listeners.forEach((l) => l())
}

export function subscribeSession(listener: () => void) {
  listeners.add(listener)
  window.addEventListener("storage", listener) // cambios desde otras pestañas
  return () => {
    listeners.delete(listener)
    window.removeEventListener("storage", listener)
  }
}

/** Devuelve el JSON crudo (string estable) para que React compare sin re-renderizar de más */
export function getSessionSnapshot() {
  return localStorage.getItem(SESSION_KEY)
}

export function parseSession(raw: string | null): SessionUser | null {
  if (!raw) return null
  try {
    return JSON.parse(raw)
  } catch {
    return null
  }
}
