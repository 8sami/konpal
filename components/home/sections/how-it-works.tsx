"use client"

import { useRef } from "react"

import { gsap, useGSAP } from "@/lib/gsap"

const stages = [
  {
    index: "01",
    title: "Plant or sponsor.",
    copy: "Plant a tree or sponsor one. One small, concrete thing.",
  },
  {
    index: "02",
    title: "We plant it with care.",
    copy: "Each site is chosen so the tree will be looked after and safe from harm.",
  },
  {
    index: "03",
    title: "Watch it grow in the open.",
    copy: "Progress and funding are public, so you can always say out loud what was planted.",
  },
  {
    index: "04",
    title: "The tree keeps giving.",
    copy: "That is the point.",
  },
] as const

export function HowItWorks() {
  const rootRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const root = rootRef.current
      if (!root) return

      const mm = gsap.matchMedia()

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const fadeUp = {
          y: 24,
          autoAlpha: 0,
          duration: 0.6,
          ease: "power2.out",
        }

        gsap.from(".how-reveal", {
          ...fadeUp,
          stagger: 0.1,
          scrollTrigger: { trigger: root, start: "top 80%", once: true },
        })

        gsap.from(".growth-stage", {
          ...fadeUp,
          stagger: 0.1,
          scrollTrigger: { trigger: ".growth-steps", start: "top 85%", once: true },
        })
      })

      return () => mm.revert()
    },
    { scope: rootRef }
  )

  return (
    <section
      ref={rootRef}
      id="how-it-works"
      className="section how !py-24"
      aria-labelledby="how-title"
    >
      <div className="container">
        <div className="how-intro how-reveal">
          <h2 id="how-title" className="mt-8">
            From a sprout to shade.
          </h2>
        </div>

        <div className="growth-steps">
          {stages.map(({ index, title, copy }) => (
            <article className="growth-stage" key={title}>
              <div className="growth-heading">
                <span className="growth-index">{index}</span>
                <h3 className="growth-title">{title}</h3>
              </div>
              <p className="growth-text">{copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
