"use client"

import { useRef } from "react"
import Image from "next/image"

import { gsap, useGSAP } from "@/lib/gsap"

const pillars = [
  {
    title: "Continuous charity.",
    description:
      "Every tree is Sadaqah Jariyah, charity that keeps giving long after plantation ends.",
    src: "/images/card1.webp",
    width: 5215,
    height: 3712,
  },
  {
    title: "Planted with care.",
    description:
      "Every site is chosen for one reason: the tree will be cared for and safe from harm.",
    src: "/images/card2.webp",
    width: 8256,
    height: 5504,
  },
  {
    title: "Open by default.",
    description:
      "Progress and funding are public. What's planted is always sayable out loud.",
    src: "/images/card3.webp",
    width: 6000,
    height: 4000,
  },
] as const

export function Pillars() {
  const rootRef = useRef<HTMLElement>(null)
  const gridRef = useRef<HTMLUListElement>(null)

  useGSAP(
    () => {
      const root = rootRef.current
      const grid = gridRef.current
      if (!root) return

      const mm = gsap.matchMedia()

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const fadeUp = {
          y: 24,
          autoAlpha: 0,
          duration: 0.6,
          ease: "power2.out",
        }

        gsap.from(".pillar-intro", {
          ...fadeUp,
          scrollTrigger: { trigger: root, start: "top 80%", once: true },
        })

        gsap.from(".pillar-card", {
          ...fadeUp,
          stagger: 0.1,
          scrollTrigger: { trigger: grid ?? root, start: "top 85%", once: true },
        })
      })

      return () => mm.revert()
    },
    { scope: rootRef }
  )

  return (
    <section
      ref={rootRef}
      id="pillars"
      className="section section-cream !pt-8 !pb-24"
      aria-labelledby="pillars-title"
    >
      <div className="container">
        <div className="pillar-intro pillar-reveal">
          <h2 id="pillars-title" className="mt-8">
            Three things we never skip.
          </h2>
        </div>

        <ul ref={gridRef} className="pillar-grid">
          {pillars.map((pillar) => (
            <li className="pillar-card pillar-reveal" key={pillar.title}>
              <Image
                className="pillar-photo"
                src={pillar.src}
                alt=""
                width={pillar.width}
                height={pillar.height}
                sizes="(min-width: 64rem) 30vw, (min-width: 48rem) 45vw, 100vw"
              />
              <div className="pillar-card-overlay" aria-hidden="true" />
              <div className="pillar-card-content">
                <h3 className="pillar-card-title">{pillar.title}</h3>
                <p className="pillar-card-copy">{pillar.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
