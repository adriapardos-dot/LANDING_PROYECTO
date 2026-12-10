import type { Metadata } from "next"

import { InfoPageView } from "@/components/info/info-page-view"
import { ABOUT } from "@/lib/info-pages"

export const metadata: Metadata = {
  title: ABOUT.title,
  description: ABOUT.description,
  alternates: { canonical: ABOUT.path },
  openGraph: { type: "website", siteName: "Lowely Scanner", locale: "es_ES", title: ABOUT.title, description: ABOUT.description, url: ABOUT.path },
}

export default function SobreNosotrosPage() {
  return <InfoPageView page={ABOUT} />
}
