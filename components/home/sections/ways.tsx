import { ArrowUpRight } from "lucide-react"

import { participationLink } from "@/components/home/participation-link"
import { Reveal } from "@/components/motion/reveals"
import { Vine } from "@/components/motion/vine"
import type { HomeDictionary } from "@/i18n/types"

export function WaysSection({ copy }: { copy: HomeDictionary["ways"] }) {
  return (
    <section
      aria-labelledby="ways-title"
      className="ways-section section-paper"
      id="take-part"
    >
      <Vine
        className="ways-vine"
        drift={-60}
        sizes="(max-width: 48rem) 40vw, 24vw"
        src="/hibiscus.webp"
        twist={-8}
      />
      <div className="container">
        <Reveal className="ways-intro">
          <h2 id="ways-title">{copy.title}</h2>
          <p className="lead">{copy.lead}</p>
        </Reveal>
        <div className="ways-columns">
          {copy.cards.map((card, index) => (
            <Reveal
              className={`ways-column ${
                card.featured ? "ways-column-dark" : "ways-column-light"
              }`}
              delay={index * 100}
              key={card.title}
            >
              <h3>{card.title}</h3>
              <p>{card.description}</p>
              <a
                className={
                  card.featured ? "button-primary" : "button-primary-outline"
                }
                href={participationLink(card.subject)}
              >
                {card.cta} <ArrowUpRight aria-hidden="true" size={18} />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
