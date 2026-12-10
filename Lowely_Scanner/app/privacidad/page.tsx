import type { Metadata } from "next"

import { InfoPageView } from "@/components/info/info-page-view"
import { PRIVACY } from "@/lib/info-pages"

export const metadata: Metadata = {
  title: PRIVACY.title,
  description: PRIVACY.description,
  alternates: { canonical: PRIVACY.path },
  openGraph: { type: "website", siteName: "Lowely Scanner", locale: "es_ES", title: PRIVACY.title, description: PRIVACY.description, url: PRIVACY.path },
}

export default function PrivacidadPage() {
  return <InfoPageView page={PRIVACY} />
}
