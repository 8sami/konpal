// TODO(confirm): set NEXT_PUBLIC_SITE_URL to the production domain before deploy.
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"

export const contactEmail = "konpal.earth@gmail.com"

export const tagline = "green today, greener tomorrow"

export const goal = 10_000

export const primaryCta = "Plant a tree"

export const navLinks = [
  { label: "What is Konpal", href: "#what-is-konpal", numeral: "01" },
  { label: "Pillars", href: "#pillars", numeral: "02" },
  { label: "Progress", href: "#progress", numeral: "03" },
  { label: "FAQ", href: "#faq", numeral: "04" },
] as const

export const socials = [
  // TODO(confirm): verify these profile URLs exist before deploy.
  {
    label: "Instagram",
    href: "https://www.instagram.com/konpal.earth/",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/konpal/",
  },
] as const
