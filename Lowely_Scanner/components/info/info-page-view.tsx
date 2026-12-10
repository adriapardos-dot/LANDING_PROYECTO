import { Footer } from "@/components/landing/footer"
import { Navbar } from "@/components/landing/navbar"
import type { InfoPage } from "@/lib/info-pages"

/** Plantilla común de las páginas Sobre nosotros, Contacto y Privacidad */
export function InfoPageView({ page }: { page: InfoPage }) {
  return (
    <div className="flex min-h-svh flex-col bg-white text-ink">
      <Navbar />
      <main className="flex-1">
        <header className="bg-sky">
          <div className="mx-auto max-w-3xl px-4 py-14 sm:py-20">
            <p className="text-sm font-bold tracking-wider text-ink uppercase">Lowely Scanner</p>
            <h1 className="mt-1 text-4xl font-extrabold sm:text-5xl">{page.title}</h1>
            <p className="mt-4 text-lg text-ink/90">{page.intro}</p>
          </div>
        </header>
        <article className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
          {page.sections.map((section) => (
            <section key={section.heading} className="mt-10 first:mt-0">
              <h2 className="text-2xl font-bold">{section.heading}</h2>
              {section.paragraphs.map((text) => (
                <p key={text} className="mt-3 leading-relaxed text-ink/80">
                  {linkify(text)}
                </p>
              ))}
            </section>
          ))}
        </article>
      </main>
      <Footer />
    </div>
  )
}

/** Convierte URLs y emails del texto en enlaces */
function linkify(text: string) {
  const parts = text.split(/(https?:\/\/[^\s]+[^\s.,]|[\w.+-]+@[\w-]+\.[\w.]+[^\s.,])/g)
  return parts.map((part, i) => {
    if (/^https?:\/\//.test(part)) {
      return (
        <a key={i} href={part} className="font-semibold break-all text-teal-ink underline underline-offset-2">
          {part}
        </a>
      )
    }
    if (/^[\w.+-]+@[\w-]+\.[\w.]+$/.test(part)) {
      return (
        <a key={i} href={`mailto:${part}`} className="font-semibold text-teal-ink underline underline-offset-2">
          {part}
        </a>
      )
    }
    return part
  })
}
