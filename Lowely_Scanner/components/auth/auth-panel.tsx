"use client"

import { useId, useRef, useState, type FormEvent, type KeyboardEvent } from "react"
import { Eye, EyeOff, LoaderCircle } from "lucide-react"

import { EMAIL_RE, login, passwordProblem, register } from "@/lib/auth-demo"
import { safeReturnPath } from "@/lib/return-path"

type Mode = "login" | "registro"

/* ---------- Campo de formulario accesible ---------- */

function Field({
  id,
  label,
  error,
  hint,
  children,
}: {
  id: string
  label: string
  error?: string
  hint?: string
  children: React.ReactNode
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-ink">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1 text-sm font-medium text-red-700">
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="mt-1 text-xs text-ink/75">
            {hint}
          </p>
        )
      )}
    </div>
  )
}

const inputClass = (hasError: boolean) =>
  `w-full rounded-2xl border-2 bg-white px-4 py-3 text-base text-ink outline-none transition placeholder:text-ink/40 focus:border-teal ${
    hasError ? "border-red-600" : "border-ink/10"
  }`

/** aria-describedby según haya error o pista */
const describedBy = (id: string, error?: string, hint?: string) =>
  error ? `${id}-error` : hint ? `${id}-hint` : undefined

/* ---------- Input de contraseña con botón mostrar/ocultar ---------- */

function PasswordInput({
  id,
  value,
  onChange,
  error,
  hint,
  autoComplete,
  inputRef,
}: {
  id: string
  value: string
  onChange: (v: string) => void
  error?: string
  hint?: string
  autoComplete: string
  inputRef?: React.Ref<HTMLInputElement>
}) {
  const [visible, setVisible] = useState(false)
  return (
    <div className="relative">
      <input
        ref={inputRef}
        id={id}
        type={visible ? "text" : "password"}
        autoComplete={autoComplete}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        aria-describedby={describedBy(id, error, hint)}
        className={`${inputClass(!!error)} pr-12`}
      />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? "Ocultar contraseña" : "Mostrar contraseña"}
        aria-pressed={visible}
        className="absolute top-1/2 right-2 -translate-y-1/2 rounded-full p-2 text-ink/75 hover:bg-sky/30 hover:text-ink"
      >
        {visible ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
      </button>
    </div>
  )
}

/* ---------- Panel principal ---------- */

/** Pestañas "Iniciar sesión" / "Crear cuenta" con validación y login de demostración */
export function AuthPanel() {
  const ids = useId()
  const [mode, setMode] = useState<Mode>("registro")
  const loginTabRef = useRef<HTMLButtonElement>(null)
  const registroTabRef = useRef<HTMLButtonElement>(null)

  // Navegación con flechas entre pestañas (patrón ARIA "tabs")
  function onTabKey(e: KeyboardEvent) {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return
    const next: Mode = mode === "login" ? "registro" : "login"
    setMode(next)
    ;(next === "login" ? loginTabRef : registroTabRef).current?.focus()
  }

  const tabs: { key: Mode; label: string }[] = [
    { key: "registro", label: "Crear cuenta" },
    { key: "login", label: "Iniciar sesión" },
  ]

  return (
    <div className="w-full max-w-md">
      <div role="tablist" aria-label="Acceso" className="grid grid-cols-2 rounded-full bg-sky/30 p-1" onKeyDown={onTabKey}>
        {tabs.map((t) => (
          <button
            key={t.key}
            ref={t.key === "login" ? loginTabRef : registroTabRef}
            role="tab"
            id={`${ids}-tab-${t.key}`}
            aria-selected={mode === t.key}
            aria-controls={`${ids}-panel-${t.key}`}
            tabIndex={mode === t.key ? 0 : -1}
            onClick={() => setMode(t.key)}
            className={`rounded-full px-4 py-2.5 text-sm font-semibold transition focus-visible:outline-3 focus-visible:outline-teal ${
              mode === t.key ? "bg-ink text-white shadow" : "text-ink hover:bg-white/60"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`${ids}-panel-${mode}`} aria-labelledby={`${ids}-tab-${mode}`} className="mt-8">
        {mode === "registro" ? (
          <RegisterForm onSwitch={() => setMode("login")} />
        ) : (
          <LoginForm onSwitch={() => setMode("registro")} />
        )}
      </div>

      <p className="mt-8 rounded-2xl bg-sun/25 px-4 py-3 text-xs text-ink/80">
        <strong>Modo demo:</strong> tu cuenta se guarda solo en este navegador. Todavía no hay servidor.
      </p>
    </div>
  )
}

/**
 * Tras entrar: vuelve a la página indicada en ?volver= (p. ej. "/#buscador"
 * para relanzar la búsqueda pendiente) o a la home. Navegación completa para
 * que la página cargue ya con la sesión iniciada.
 */
const goHome = () => window.location.replace(safeReturnPath(new URLSearchParams(window.location.search).get("volver")))

/* ---------- Formulario de registro ---------- */

type RegisterErrors = { name?: string; email?: string; password?: string; confirm?: string; terms?: string; form?: string }

function RegisterForm({ onSwitch }: { onSwitch: () => void }) {
  const ids = useId()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirm, setConfirm] = useState("")
  const [terms, setTerms] = useState(false)
  const [errors, setErrors] = useState<RegisterErrors>({})
  const [loading, setLoading] = useState(false)
  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const passwordRef = useRef<HTMLInputElement>(null)
  const confirmRef = useRef<HTMLInputElement>(null)
  const termsRef = useRef<HTMLInputElement>(null)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const next: RegisterErrors = {}
    if (name.trim().length < 2) next.name = "¿Cómo te llamas?"
    if (!EMAIL_RE.test(email.trim())) next.email = "Escribe un email válido."
    const pwd = passwordProblem(password)
    if (pwd) next.password = pwd
    if (confirm !== password) next.confirm = "Las contraseñas no coinciden."
    if (!terms) next.terms = "Tienes que aceptar las condiciones para continuar."
    setErrors(next)

    // Foco al primer campo con error
    const order = [
      [next.name, nameRef],
      [next.email, emailRef],
      [next.password, passwordRef],
      [next.confirm, confirmRef],
      [next.terms, termsRef],
    ] as const
    const firstInvalid = order.find(([error]) => error)
    if (firstInvalid) return firstInvalid[1].current?.focus()

    setLoading(true)
    try {
      await register(name, email, password)
      goHome()
    } catch (err) {
      setErrors({ form: (err as Error).message })
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div>
        <h1 className="text-3xl font-extrabold text-ink">Crea tu cuenta</h1>
        <p className="mt-1 text-ink/70">Gratis. Te lleva 30 segundos.</p>
      </div>

      {errors.form && (
        <p role="alert" className="rounded-2xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {errors.form}{" "}
          <button type="button" onClick={onSwitch} className="font-semibold underline">
            Ir a iniciar sesión
          </button>
        </p>
      )}

      <Field id={`${ids}-name`} label="Nombre" error={errors.name}>
        <input
          ref={nameRef}
          id={`${ids}-name`}
          autoComplete="given-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-invalid={!!errors.name}
          aria-describedby={describedBy(`${ids}-name`, errors.name)}
          className={inputClass(!!errors.name)}
        />
      </Field>

      <Field id={`${ids}-email`} label="Email" error={errors.email}>
        <input
          ref={emailRef}
          id={`${ids}-email`}
          type="email"
          inputMode="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={!!errors.email}
          aria-describedby={describedBy(`${ids}-email`, errors.email)}
          className={inputClass(!!errors.email)}
        />
      </Field>

      <Field id={`${ids}-password`} label="Contraseña" error={errors.password} hint="Mínimo 8 caracteres, con letras y números.">
        <PasswordInput
          inputRef={passwordRef}
          id={`${ids}-password`}
          autoComplete="new-password"
          value={password}
          onChange={setPassword}
          error={errors.password}
          hint="Mínimo 8 caracteres, con letras y números."
        />
      </Field>

      <Field id={`${ids}-confirm`} label="Repite la contraseña" error={errors.confirm}>
        <PasswordInput
          inputRef={confirmRef}
          id={`${ids}-confirm`}
          autoComplete="new-password"
          value={confirm}
          onChange={setConfirm}
          error={errors.confirm}
        />
      </Field>

      <div>
        <label className="flex cursor-pointer items-start gap-3 text-sm text-ink/80">
          <input
            ref={termsRef}
            type="checkbox"
            checked={terms}
            onChange={(e) => setTerms(e.target.checked)}
            aria-invalid={!!errors.terms}
            aria-describedby={errors.terms ? `${ids}-terms-error` : undefined}
            className="mt-0.5 size-5 shrink-0 accent-orange"
          />
          <span>
            Acepto las <a href="#" className="font-semibold text-teal-ink underline">condiciones de uso</a> y la{" "}
            <a href="#" className="font-semibold text-teal-ink underline">política de privacidad</a>.
          </span>
        </label>
        {errors.terms && (
          <p id={`${ids}-terms-error`} className="mt-1 text-sm font-medium text-red-700">
            {errors.terms}
          </p>
        )}
      </div>

      <SubmitButton loading={loading}>Crear cuenta y empezar</SubmitButton>

      <p className="text-center text-sm text-ink/70">
        ¿Ya tienes cuenta?{" "}
        <button type="button" onClick={onSwitch} className="font-semibold text-teal-ink hover:underline">
          Inicia sesión
        </button>
      </p>
    </form>
  )
}

/* ---------- Formulario de inicio de sesión ---------- */

type LoginErrors = { email?: string; password?: string; form?: string }

function LoginForm({ onSwitch }: { onSwitch: () => void }) {
  const ids = useId()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [errors, setErrors] = useState<LoginErrors>({})
  const [loading, setLoading] = useState(false)
  const emailRef = useRef<HTMLInputElement>(null)
  const passwordRef = useRef<HTMLInputElement>(null)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const next: LoginErrors = {}
    if (!EMAIL_RE.test(email.trim())) next.email = "Escribe un email válido."
    if (!password) next.password = "Escribe tu contraseña."
    setErrors(next)
    if (next.email) return emailRef.current?.focus()
    if (next.password) return passwordRef.current?.focus()

    setLoading(true)
    try {
      await login(email, password)
      goHome()
    } catch (err) {
      setErrors({ form: (err as Error).message })
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div>
        <h1 className="text-3xl font-extrabold text-ink">¡Hola de nuevo!</h1>
        <p className="mt-1 text-ink/70">Entra y sigue planeando tu próxima ruta.</p>
      </div>

      {errors.form && (
        <p role="alert" className="rounded-2xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {errors.form}
        </p>
      )}

      <Field id={`${ids}-email`} label="Email" error={errors.email}>
        <input
          ref={emailRef}
          id={`${ids}-email`}
          type="email"
          inputMode="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={!!errors.email}
          aria-describedby={describedBy(`${ids}-email`, errors.email)}
          className={inputClass(!!errors.email)}
        />
      </Field>

      <Field id={`${ids}-password`} label="Contraseña" error={errors.password}>
        <PasswordInput
          inputRef={passwordRef}
          id={`${ids}-password`}
          autoComplete="current-password"
          value={password}
          onChange={setPassword}
          error={errors.password}
        />
      </Field>

      <SubmitButton loading={loading}>Iniciar sesión</SubmitButton>

      <p className="text-center text-sm text-ink/70">
        ¿Aún no tienes cuenta?{" "}
        <button type="button" onClick={onSwitch} className="font-semibold text-teal-ink hover:underline">
          Regístrate gratis
        </button>
      </p>
    </form>
  )
}

function SubmitButton({ loading, children }: { loading: boolean; children: React.ReactNode }) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-orange px-6 py-4 font-heading text-lg font-bold text-ink shadow-lg shadow-orange/30 transition hover:brightness-105 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:opacity-70"
    >
      {loading && <LoaderCircle className="size-5 animate-spin" aria-hidden />}
      {children}
    </button>
  )
}
