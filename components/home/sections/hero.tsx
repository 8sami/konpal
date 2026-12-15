"use client"

import { useRef } from "react"

import { HeroLogo } from "./hero-logo"
import { UnderlineLink } from "@/components/ui/underline-link"
import { primaryCta } from "@/data/site"
import { gsap, useGSAP } from "@/lib/gsap"

export function Hero() {
  const rootRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const root = rootRef.current
      if (!root) return

      const mm = gsap.matchMedia()

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".hero-reveal", {
          y: 24,
          autoAlpha: 0,
          duration: 0.6,
          ease: "power2.out",
          stagger: 0.1,
          scrollTrigger: { trigger: root, start: "top 80%", once: true },
        })
      })

      return () => mm.revert()
    },
    { scope: rootRef }
  )

  return (
    <section
      ref={rootRef}
      className="hero"
      id="top"
      aria-labelledby="hero-title"
    >
      <HeroLogo />

      <div className="hero-inner">
        <h1 id="hero-title" className="hero-title hero-reveal">
          Plant a tree. It{" "}
          <UnderlineLink renderAs="span" active variant={0} className="hero-underline">
            keeps giving
          </UnderlineLink>
          .
        </h1>
        <p className="hero-support hero-reveal">
          Planting trees as continuous charity.
        </p>
        <a
          className="btn btn-primary hero-reveal"
          href="#plant"
          data-plant-trigger
        >
          {primaryCta}
        </a>
      </div>
    </section>
  )
}
