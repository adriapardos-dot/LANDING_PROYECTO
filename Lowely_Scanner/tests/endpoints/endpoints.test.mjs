/**
 * Tests de endpoints públicos (SEO, agentes de IA, HTTP).
 * Necesitan el servidor arrancado:
 *   npm run build && npm start            (en otra terminal)
 *   npm run test:endpoints
 * Contra producción:  BASE_URL=https://lowelyscanner.vercel.app npm run test:endpoints
 */
import { test } from "node:test"
import assert from "node:assert/strict"

const BASE = (process.env.BASE_URL ?? "http://localhost:3000").replace(/\/$/, "")
const SITE = "https://lowelyscanner.vercel.app" // URL canónica que deben anunciar los metadatos

const get = (path, headers = {}, init = {}) => fetch(BASE + path, { headers, ...init })
const html = (path) => get(path, { Accept: "text/html" })
const md = (path) => get(path, { Accept: "text/markdown" })

/** Texto visible aproximado de un HTML (sin scripts, estilos ni etiquetas) */
function visibleText(source) {
  return source
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z#0-9]+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim()
}

/* ---------- robots, sitemap, llms.txt ---------- */

test("robots.txt válido, con sitemap y sin redirecciones", async () => {
  const res = await get("/robots.txt", {}, { redirect: "manual" })
  assert.equal(res.status, 200)
  assert.match(res.headers.get("content-type"), /text\/plain/)
  const body = await res.text()
  assert.match(body, /^User-Agent: \*/m)
  assert.match(body, /^Allow: \/$/m)
  assert.match(body, new RegExp(`^Sitemap: ${SITE}/sitemap.xml$`, "m"))
  assert.doesNotMatch(body, /<html/i)
})

test("sitemap.xml lista las páginas públicas con lastmod", async () => {
  const res = await get("/sitemap.xml")
  assert.equal(res.status, 200)
  assert.match(res.headers.get("content-type"), /xml/)
  const body = await res.text()
  for (const path of ["", "/sobre-nosotros", "/contacto", "/privacidad"]) {
    assert.ok(body.includes(`<loc>${SITE}${path}</loc>`), `falta ${path || "/"} en el sitemap`)
  }
  assert.match(body, /<lastmod>/)
  assert.doesNotMatch(body, /\/acceso/)
})

test("llms.txt sigue el formato y tiene sección When to use", async () => {
  const res = await get("/llms.txt")
  assert.equal(res.status, 200)
  assert.match(res.headers.get("content-type"), /text\/plain/)
  const body = await res.text()
  assert.match(body, /^# Lowely Scanner\n\n> .+/)
  assert.match(body, /^## When to use/m)
  assert.match(body, /\]\(https:\/\/lowelyscanner\.vercel\.app\/sobre-nosotros\)/)
})

/* ---------- Home: HTML, metadatos, JSON-LD ---------- */

test("home pública: HTML con contenido sin JavaScript y un único H1", async () => {
  const res = await html("/")
  assert.equal(res.status, 200, "la home no debe redirigir al login")
  assert.match(res.headers.get("content-type"), /text\/html/)
  const body = await res.text()
  assert.equal((body.match(/<h1[\s>]/g) ?? []).length, 1)
  assert.ok(visibleText(body).length >= 500, "menos de 500 caracteres de texto en el HTML")
})

test("home: niveles de encabezado sin saltos (h1 → h2 → h3)", async () => {
  const body = await (await html("/")).text()
  const levels = [...body.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]))
  assert.equal(levels[0], 1)
  for (let i = 1; i < levels.length; i++) {
    assert.ok(levels[i] <= levels[i - 1] + 1, `salto de h${levels[i - 1]} a h${levels[i]}`)
  }
})

test("home: los carruseles con scroll horizontal contienen sus textos sr-only (sin desbordar en móvil)", async () => {
  // Un hijo position:absolute (sr-only) solo queda recortado por un contenedor con overflow
  // si ese contenedor está posicionado. Si no, ensancha toda la página en móvil (pasó en #retos).
  const body = await (await html("/")).text()
  const scrollers = [...body.matchAll(/<(?:ul|div|ol)[^>]*class="([^"]*\boverflow-x-auto\b[^"]*)"/g)].map((m) => m[1])
  assert.ok(scrollers.length > 0, "no se encontró el carrusel de retos")
  for (const cls of scrollers) assert.match(cls, /(^|\s)relative(\s|$)/, `contenedor sin relative: ${cls}`)
})

test("home: lang, canonical, og:type, og:image y description", async () => {
  const body = await (await html("/")).text()
  assert.match(body, /<html[^>]*lang="es"/)
  assert.match(body, new RegExp(`<link rel="canonical" href="${SITE}"`))
  assert.match(body, /<meta property="og:type" content="website"/)
  assert.match(body, /<meta property="og:image" content="https?:\/\/[^"]+opengraph-image/)
  assert.match(body, /<meta name="description" content=".{50,}"/)
})

test("home: JSON-LD con Organization (contacto), WebApplication (ofertas) y FAQPage", async () => {
  const body = await (await html("/")).text()
  const match = body.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)
  assert.ok(match, "no hay JSON-LD")
  const graph = JSON.parse(match[1])["@graph"]
  const byType = (t) => graph.find((n) => n["@type"] === t)

  const org = byType("Organization")
  assert.equal(org.name, "Lowely Scanner")
  assert.equal(org.url, SITE)
  assert.ok(org.email && org.contactPoint?.email, "Organization sin email/contactPoint")

  const app = byType("WebApplication")
  assert.ok(app.offers.length >= 2)
  assert.ok(app.keywords.length > 0)

  assert.ok(byType("FAQPage").mainEntity.length >= 5)
  assert.ok(byType("WebSite"))
})

test("og:image se sirve como PNG", async () => {
  const res = await get("/opengraph-image")
  assert.equal(res.status, 200)
  assert.match(res.headers.get("content-type"), /image\/png/)
})

/* ---------- Negociación de Markdown ---------- */

test("home en Markdown con Accept: text/markdown y Vary: Accept", async () => {
  const res = await md("/")
  assert.equal(res.status, 200)
  assert.match(res.headers.get("content-type"), /^text\/markdown/)
  assert.match(res.headers.get("vary") ?? "", /\bAccept\b/i)
  const body = await res.text()
  assert.match(body, /^# Lowely Scanner/)
  assert.ok(body.length > 1000)
})

test("un navegador normal sigue recibiendo HTML en la home", async () => {
  const res = await get("/", {
    Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
  })
  assert.equal(res.status, 200)
  assert.match(res.headers.get("content-type"), /text\/html/)
})

for (const path of ["/sobre-nosotros", "/contacto", "/privacidad", "/about", "/contact", "/privacy"]) {
  test(`página de confianza ${path}: HTML ≥500 caracteres, canonical y versión Markdown`, async () => {
    const res = await html(path)
    assert.equal(res.status, 200)
    const body = await res.text()
    assert.ok(visibleText(body).length >= 500, `${path}: menos de 500 caracteres`)
    assert.match(body, /<link rel="canonical" href="https:\/\/lowelyscanner\.vercel\.app\/(sobre-nosotros|contacto|privacidad)"/)

    const mdRes = await md(path)
    assert.equal(mdRes.status, 200)
    assert.match(mdRes.headers.get("content-type"), /^text\/markdown/)
  })
}

/* ---------- 404 ---------- */

test("ruta inexistente: 404 real en HTML", async () => {
  const res = await html("/esta-ruta-no-existe-123")
  assert.equal(res.status, 404)
  assert.match(res.headers.get("content-type"), /text\/html/)
})

test("ruta inexistente: 404 con cuerpo Markdown que apunta a llms.txt y sitemap", async () => {
  const res = await md("/esta-ruta-no-existe-123")
  assert.equal(res.status, 404)
  assert.match(res.headers.get("content-type"), /^text\/markdown/)
  const body = await res.text()
  assert.ok(body.length >= 20)
  assert.match(body, /llms\.txt/)
  assert.match(body, /sitemap\.xml/)
})

/* ---------- Acceso ---------- */

test("/acceso: sin sesión muestra el formulario (y no se indexa)", async () => {
  const res = await get("/acceso", { Accept: "text/html" }, { redirect: "manual" })
  assert.equal(res.status, 200)
  assert.match(await res.text(), /<meta name="robots" content="noindex, follow"/)
})

test("/acceso con sesión vuelve a ?volver= y rechaza destinos externos", async () => {
  const cookie = { Cookie: "lowely_session=1" }
  const ok = await get("/acceso?volver=%2F%23buscador", cookie, { redirect: "manual" })
  // Location puede ser relativa: se resuelve contra el servidor probado
  const target = (res) => new URL(res.headers.get("location"), BASE)

  assert.equal(ok.status, 307)
  assert.equal(target(ok).pathname, "/")
  assert.equal(target(ok).hash, "#buscador")

  const evil = await get("/acceso?volver=%2F%2Fevil.com", cookie, { redirect: "manual" })
  assert.equal(evil.status, 307)
  assert.equal(target(evil).host, new URL(BASE).host)
  assert.equal(target(evil).pathname, "/")
})
