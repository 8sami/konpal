import { ArrowUpRight } from "lucide-react"
import Image from "next/image"

import { participationLink } from "@/components/home/participation-link"
import { Reveal } from "@/components/motion/reveals"
import { Vine } from "@/components/motion/vine"
import type { HomeDictionary } from "@/i18n/types"

type EventItem = HomeDictionary["events"]["items"][number]

/**
 * One card per entry in `home.events.items` (i18n/dictionaries/en.json).
 * Add, remove or reorder entries there; leave `image` empty for a decorative
 * vine panel, or set it to a path under /public together with `imageAlt`.
 */
function EventCard({ event, index }: { event: EventItem; index: number }) {
  return (
    <Reveal className="event-card" delay={index * 90}>
      <div className="event-copy">
        <p className="eyebrow">{event.label}</p>
        <h3>{event.title}</h3>
        <p className="event-description">{event.description}</p>
        <p className="event-meta">
          <span>{event.date}</span>
          {event.location ? <span>{event.location}</span> : null}
        </p>
        <a className="button-primary" href={participationLink(event.subject)}>
          {event.cta} <ArrowUpRight aria-hidden="true" size={18} />
        </a>
      </div>
      <div className="event-media">
        {event.image ? (
          <Image
            alt={event.imageAlt}
            className="event-image"
            fill
            sizes="(max-width: 60rem) 90vw, 40vw"
            src={event.image}
          />
        ) : (
          <Vine
            className="event-vine"
            drift={40}
            sizes="(max-width: 60rem) 70vw, 30vw"
            src="/vine-branch.webp"
            twist={4}
          />
        )}
      </div>
    </Reveal>
  )
}

export function EventsSection({ copy }: { copy: HomeDictionary["events"] }) {
  return (
    <section
      aria-labelledby="events-title"
      className="events-section section-forest"
      id="events"
    >
      <Image
        alt=""
        aria-hidden="true"
        className="events-hill"
        height={512}
        loading="lazy"
        sizes="(max-width: 64rem) 100vw, 64rem"
        src="/hill.webp"
        width={512}
      />
      <div className="container">
        <Reveal className="events-heading">
          <h2 id="events-title">{copy.title}</h2>
        </Reveal>
        <div className="events-list">
          {copy.items.length === 0 ? (
            <p className="events-empty">{copy.empty}</p>
          ) : (
            copy.items.map((event, index) => (
              <EventCard event={event} index={index} key={event.id} />
            ))
          )}
        </div>
      </div>
    </section>
  )
}
