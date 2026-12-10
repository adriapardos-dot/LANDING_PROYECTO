import type { Metadata } from "next"

import { InfoPageView } from "@/components/info/info-page-view"
import { CONTACT } from "@/lib/info-pages"

export const metadata: Metadata = {
  title: CONTACT.title,
  description: CONTACT.description,
  alternates: { canonical: CONTACT.path },
  openGraph: { type: "website", siteName: "Lowely Scanner", locale: "es_ES", title: CONTACT.title, description: CONTACT.description, url: CONTACT.path },
}

export default function ContactoPage() {
  return <InfoPageView page={CONTACT} />
}
