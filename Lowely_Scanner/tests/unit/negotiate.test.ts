import { test } from "node:test"
import assert from "node:assert/strict"

import { prefersMarkdown } from "../../lib/negotiate.ts"
import { safeReturnPath } from "../../lib/return-path.ts"

test("Markdown cuando se pide explícitamente", () => {
  assert.equal(prefersMarkdown("text/markdown"), true)
  assert.equal(prefersMarkdown("text/markdown; charset=utf-8"), true)
  assert.equal(prefersMarkdown("TEXT/MARKDOWN"), true)
})

test("Markdown gana si su q es mayor o igual que el de HTML", () => {
  assert.equal(prefersMarkdown("text/markdown, text/html;q=0.9"), true)
  assert.equal(prefersMarkdown("text/html;q=0.5, text/markdown;q=0.8"), true)
  assert.equal(prefersMarkdown("text/markdown, text/html"), true)
})

test("HTML para navegadores y clientes que prefieren HTML", () => {
  const chrome = "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8"
  assert.equal(prefersMarkdown(chrome), false)
  assert.equal(prefersMarkdown("text/html, text/markdown;q=0.5"), false)
  assert.equal(prefersMarkdown("*/*"), false)
  assert.equal(prefersMarkdown("text/*"), false)
})

test("Sin cabecera o con q=0 no hay Markdown", () => {
  assert.equal(prefersMarkdown(null), false)
  assert.equal(prefersMarkdown(undefined), false)
  assert.equal(prefersMarkdown(""), false)
  assert.equal(prefersMarkdown("text/markdown;q=0"), false)
  assert.equal(prefersMarkdown("text/markdown;q=abc"), false)
})

test("safeReturnPath acepta rutas internas", () => {
  assert.equal(safeReturnPath("/"), "/")
  assert.equal(safeReturnPath("/#buscador"), "/#buscador")
  assert.equal(safeReturnPath("/#premium"), "/#premium")
})

test("safeReturnPath rechaza redirecciones abiertas", () => {
  assert.equal(safeReturnPath(null), "/")
  assert.equal(safeReturnPath(""), "/")
  assert.equal(safeReturnPath("https://evil.com"), "/")
  assert.equal(safeReturnPath("//evil.com"), "/")
  assert.equal(safeReturnPath("/\\evil.com"), "/")
  assert.equal(safeReturnPath("javascript:alert(1)"), "/")
})
