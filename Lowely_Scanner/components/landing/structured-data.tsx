import { FAQS, PREMIUM_PRICES } from "@/lib/content"
import { SITE, absoluteUrl } from "@/lib/site"

/**
 * JSON-LD (schema.org) de la home: organización, web, aplicación (con sus
 * planes) y preguntas frecuentes. Lo leen buscadores y agentes de IA para
 * identificar el producto sin interpretar el HTML.
 * Todos los datos salen de lib/site.ts y lib/content.ts (lo mismo que se ve en la página).
 */

const ORG_ID = `${SITE.url}/#organization`

const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: SITE.name,
      url: SITE.url,
      logo: absoluteUrl("/icon.svg"),
      description: SITE.description,
      email: SITE.email,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: SITE.email,
        availableLanguage: ["es"],
        url: absoluteUrl("/contacto"),
      },
      sameAs: [SITE.repo],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      description: SITE.tagline,
      inLanguage: SITE.lang,
      publisher: { "@id": ORG_ID },
    },
    {
      "@type": "WebApplication",
      "@id": `${SITE.url}/#app`,
      name: SITE.name,
      url: SITE.url,
      description: SITE.description,
      applicationCategory: "TravelApplication",
      operatingSystem: "Web",
      inLanguage: SITE.lang,
      keywords: SITE.keywords.join(", "),
      audience: { "@type": "PeopleAudience", suggestedMinAge: 18, suggestedMaxAge: 25 },
      publisher: { "@id": ORG_ID },
      offers: [
        {
          "@type": "Offer",
          name: "Plan Gratis",
          description: "3 rutas al mes, desglose de gastos y filtros avanzados.",
          price: 0,
          priceCurrency: "EUR",
        },
        {
          "@type": "Offer",
          name: "Lowely Premium (mensual)",
          description: "Rutas ilimitadas, mapa offline y GPX, alertas de precio de albergues y rutas en grupo.",
          price: PREMIUM_PRICES.mensual,
          priceCurrency: "EUR",
        },
        {
          "@type": "Offer",
          name: "Lowely Premium (anual)",
          description: "Todo Premium con pago anual.",
          price: PREMIUM_PRICES.anual,
          priceCurrency: "EUR",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE.url}/#faq`,
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
}

// "<" escapado para que ningún texto pueda cerrar la etiqueta <script>
const json = JSON.stringify(graph).replace(/</g, "\\u003c")

export function StructuredData() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
