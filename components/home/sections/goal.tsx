"use client"

import { useRef } from "react"

import { goal } from "@/data/site"
import { gsap, useGSAP } from "@/lib/gsap"

export function Goal() {
  const rootRef = useRef<HTMLElement>(null)
  const numberRef = useRef<HTMLSpanElement>(null)

  useGSAP(
    () => {
      const root = rootRef.current
      const number = numberRef.current
      if (!root || !number) return

      const mm = gsap.matchMedia()

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".goal-reveal", {
          y: 24,
          autoAlpha: 0,
          duration: 0.6,
          ease: "power2.out",
          stagger: 0.1,
          scrollTrigger: { trigger: root, start: "top 80%", once: true },
        })

        const counter = { value: 0 }
        gsap.to(counter, {
          value: goal,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: { trigger: root, start: "top 80%", once: true },
          onUpdate: () => {
            number.textContent = Math.round(counter.value).toLocaleString("en")
          },
        })
      })

      return () => mm.revert()
    },
    { scope: rootRef }
  )

  return (
    <section
      ref={rootRef}
      className="section goal section-charcoal !pt-32 !pb-24"
      aria-labelledby="goal-title"
    >
      <div className="container">
        <div className="goal-content">
          <p className="eyebrow goal-reveal">Our goal</p>
          <h2 id="goal-title" className="goal-number mt-32 goal-reveal">
            <span ref={numberRef}>{goal.toLocaleString("en")}</span>
            <span className="sr-only"> trees to plant</span>
          </h2>
          <p className="goal-label mt-24 goal-reveal">
            trees to plant as Sadaqah Jariyah.
          </p>
        </div>
      </div>
    </section>
  )
}
