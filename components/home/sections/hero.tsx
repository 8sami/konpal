import { ArrowUpRight } from "lucide-react"

import { participationLink } from "@/components/home/participation-link"
import { Vine } from "@/components/motion/vine"
import type { HomeDictionary } from "@/i18n/types"
import { discordInviteUrl } from "@/lib/site"

export function HeroSection({
  copy,
  tagline,
}: {
  copy: HomeDictionary["hero"]
  tagline: string
}) {
  return (
    <section className="hero-section" aria-labelledby="hero-title">
      <Vine
        className="hero-vine hero-vine-left"
        drift={110}
        priority
        sizes="(max-width: 48rem) 62vw, 34vw"
        src="/vine-lilac.webp"
        twist={5}
      />
      <Vine
        className="hero-vine hero-vine-right"
        drift={-70}
        flip
        sizes="(max-width: 48rem) 48vw, 26vw"
        src="/vine-lilac.webp"
        twist={-7}
      />
      <div className="hero-inner container">
        <div className="hero-copy">
          <h1 id="hero-title">{copy.title}</h1>
          <p className="hero-description">{copy.description}</p>
          <div className="hero-actions">
            <a
              className="button-primary"
              href={participationLink(copy.primarySubject)}
            >
              {copy.primaryCta} <ArrowUpRight aria-hidden="true" size={18} />
            </a>
            <a
              className="button-secondary"
              href={
                discordInviteUrl ?? participationLink(copy.secondarySubject)
              }
            >
              {copy.secondaryCta} <ArrowUpRight aria-hidden="true" size={18} />
            </a>
          </div>
        </div>
        <p className="hero-caption">{tagline}</p>
      </div>
    </section>
  )
}
