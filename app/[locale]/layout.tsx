import type { Metadata, Viewport } from "next"
import { Nunito } from "next/font/google"
import { notFound } from "next/navigation"

import "../globals.css"
import { faqItems } from "@/data/faq"
import { siteUrl, socials } from "@/data/site"
import { PlantDialogProvider } from "@/components/ui/plant-dialog-provider"
import { ThemeProvider } from "@/components/theme-provider"
import { hasLocale, localeDirections, locales } from "@/i18n/config"
import { getDictionary } from "@/i18n/get-dictionary"
import { cn } from "@/lib/utils"

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
})

const description =
  "Konpal is a youth-led organization planting 10,000 trees as Sadaqah Jariyah, continuous charity that keeps giving long after planting ends. Plant a tree today."

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "NGO",
  name: "Konpal",
  alternateName: "کونپل",
  url: siteUrl,
  logo: `${siteUrl}/logo/konpal-logo-white.png`,
  description,
  sameAs: socials.map((profile) => profile.href),
}

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Konpal",
  url: siteUrl,
  alternateName: "کونپل",
}

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#232620",
  colorScheme: "light",
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params

  if (!hasLocale(locale)) {
    notFound()
  }

  const dictionary = await getDictionary(locale)

  return {
    metadataBase: new URL(siteUrl),
    title: dictionary.metadata.title,
    description: dictionary.metadata.description,
    alternates: { canonical: `/${locale}` },
    openGraph: {
      type: "website",
      siteName: "Konpal",
      title: dictionary.metadata.title,
      description: dictionary.metadata.description,
      url: `/${locale}`,
      images: [
        {
          url: "/opengraph-image.png",
          width: 1200,
          height: 630,
          alt: "Konpal",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dictionary.metadata.title,
      description: dictionary.metadata.description,
      images: ["/opengraph-image.png"],
    },
    robots: { index: true, follow: true },
    icons: {
      icon: "/icon.png",
    },
    manifest: "/manifest.webmanifest",
  }
}

export default async function LocaleLayout(props: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await props.params

  if (!hasLocale(locale)) {
    notFound()
  }

  return (
    <html
      lang={locale}
      dir={localeDirections[locale]}
      suppressHydrationWarning
      className={cn("antialiased", nunito.variable, "font-sans")}
    >
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([orgSchema, websiteSchema, faqSchema]),
          }}
        />
        <ThemeProvider>
          <PlantDialogProvider>{props.children}</PlantDialogProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
