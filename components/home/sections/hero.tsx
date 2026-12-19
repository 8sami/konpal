import { ArrowDown, ArrowUpRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { HeroCharacterExplorer } from "@/components/home/hero-character-explorer"
import { participationLink } from "@/components/home/participation-link"
import type { HomeDictionary } from "@/i18n/types"

const heroLeafBack = {
  className: "hero-flora-leaf-back",
  src: "/leaf.webp",
  width: 1251,
  height: 1610,
} as const

const heroLeafInner = {
  className: "hero-flora-leaf-inner",
  src: "/leaf.webp",
  width: 1251,
  height: 1610,
} as const

const heroDaisy = {
  className: "hero-flora-daisy",
  src: "/daisy.webp",
  width: 1795,
  height: 1799,
} as const

const heroAnemone = {
  className: "hero-flora-anemone",
  src: "/anemone.webp",
  width: 1761,
  height: 1795,
} as const

const heroRanunculus = {
  className: "hero-flora-ranunculus",
  src: "/ranunculus.webp",
  width: 1681,
  height: 1700,
} as const

const heroCornerFlora = {
  left: [heroLeafBack, heroAnemone, heroDaisy, heroLeafInner],
  right: [heroLeafBack, heroRanunculus, heroDaisy, heroLeafInner],
} as const

export function HeroSection({
  copy,
  logoAlt,
}: {
  copy: HomeDictionary["hero"]
  logoAlt: string
}) {
  return (
    <section className="hero-section" aria-labelledby="hero-title">
      <div aria-hidden="true" className="hero-flora">
        {(["left", "right"] as const).map((side) => (
          <div className={`hero-corner hero-corner-${side}`} key={side}>
            {heroCornerFlora[side].map((item) => (
              <Image
                alt=""
                className={`hero-flora-item ${item.className}`}
                height={item.height}
                key={item.className}
                sizes="(max-width: 48rem) 18vw, 12vw"
                src={item.src}
                width={item.width}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="hero-inner container">
        <div className="hero-copy">
          <Image
            alt={logoAlt}
            className="hero-logo"
            height={46}
            loading="eager"
            src="/konpal-logo-white.png"
            width={196}
          />
          <h1 id="hero-title">{copy.title}</h1>
          <p className="hero-description">{copy.description}</p>
          <div className="hero-actions">
            <a
              className="button-primary"
              href={participationLink(copy.primarySubject)}
            >
              {copy.primaryCta} <ArrowUpRight aria-hidden="true" size={18} />
            </a>
            <Link className="button-secondary" href="#purpose">
              {copy.secondaryCta} <ArrowDown aria-hidden="true" size={16} />
            </Link>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="hero-showcase">
        <div className="hero-plant">
          <Image
            alt=""
            className="hero-sapling"
            fetchPriority="high"
            height={1365}
            loading="eager"
            sizes="(max-width: 48rem) 30vw, 20vw"
            src="/sapling.webp"
            width={649}
          />
        </div>
        <HeroCharacterExplorer />
      </div>
    </section>
  )
}
