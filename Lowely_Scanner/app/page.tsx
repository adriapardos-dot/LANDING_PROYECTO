import { ExampleRoute } from "@/components/landing/example-route"
import { Faq } from "@/components/landing/faq"
import { FinalCta } from "@/components/landing/final-cta"
import { FloatingDock } from "@/components/landing/floating-dock"
import { Footer } from "@/components/landing/footer"
import { Hero } from "@/components/landing/hero"
import { HowItWorks } from "@/components/landing/how-it-works"
import { Navbar } from "@/components/landing/navbar"
import { Premium } from "@/components/landing/premium"
import { ProductIntro } from "@/components/landing/product-intro"
import { RouteChallenges } from "@/components/landing/route-challenges"
import { StructuredData } from "@/components/landing/structured-data"
import { Testimonials } from "@/components/landing/testimonials"
import { WhyUs } from "@/components/landing/why-us"

/**
 * Landing de Lowely Scanner: generador de rutas por etapas según tu presupuesto.
 * Cada sección vive en su propio componente dentro de components/landing/.
 * (Los filtros avanzados están dentro del buscador del Hero.)
 */
export default function Page() {
  return (
    <div className="flex min-h-svh flex-col bg-white text-ink">
      <a
        href="#buscador"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-full focus:bg-sun focus:px-4 focus:py-2 focus:font-semibold"
      >
        Saltar al buscador
      </a>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ProductIntro />
        <HowItWorks />
        <ExampleRoute />
        <RouteChallenges />
        <WhyUs />
        <Premium />
        <Testimonials />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <FloatingDock />
      <StructuredData />
    </div>
  )
}
