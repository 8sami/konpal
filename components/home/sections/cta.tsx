"use client"

import { useRef } from "react"
import Image from "next/image"

import { PlantForm } from "@/components/ui/plant-form"
import { tagline } from "@/data/site"
import { gsap, useGSAP } from "@/lib/gsap"

export function Cta() {
  const rootRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const root = rootRef.current
      if (!root) return

      const mm = gsap.matchMedia()

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".cta-reveal", {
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
      id="plant"
      className="section cta !py-24"
      aria-labelledby="cta-title"
    >
      <Image
        className="cta-photo"
        src="/images/card2.webp"
        alt=""
        width={8256}
        height={5504}
        sizes="100vw"
      />
      <div className="cta-overlay" aria-hidden="true" />

      <div className="cta-grid container">
        <div className="cta-copy cta-reveal">
          <p className="eyebrow">Take part</p>
          <h2 id="cta-title" className="cta-title mt-8">
            Plant a tree.
          </h2>
          <p className="lead mt-4">
            Do one small thing today. Plant a tree and keep giving.
          </p>
        </div>

        <div className="cta-form-panel cta-reveal">
          <PlantForm tone="dark" id="plant-form" selectIcon />
          <p className="cta-tagline mt-8">{tagline}</p>
        </div>
      </div>
    </section>
  )
}
