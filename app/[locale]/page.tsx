import { notFound } from "next/navigation"

import { HomePage } from "@/components/home/homepage"
import { hasLocale } from "@/i18n/config"

export default async function Page(props: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await props.params

  if (!hasLocale(locale)) {
    notFound()
  }

  return <HomePage />
}
