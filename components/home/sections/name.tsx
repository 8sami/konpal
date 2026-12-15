"use client"

import { useRef } from "react"
import Image from "next/image"

import { gsap, useGSAP } from "@/lib/gsap"

export function Name() {
  const rootRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const root = rootRef.current
      if (!root) return

      const mm = gsap.matchMedia()

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".name-reveal", {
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
      id="what-is-konpal"
      className="section section-cream !pt-16 !pb-8"
      aria-labelledby="name-title"
    >
      <div className="name-feature container name-reveal">
        <Image
          className="name-photo"
          src="/images/sapling.webp"
          alt=""
          width={5568}
          height={3712}
          sizes="(min-width: 56rem) 56rem, 100vw"
        />

        <div className="name-copy">
          <h2 id="name-title">
            Konpal is a fresh sprout.
          </h2>
          <p className="lead">
            Konpal is the Urdu word for a fresh sprout, the first tender leaf
            that pushes up out of the soil. A befitting name for a youth-led
            organization built around planting trees in hope for a greener
            future.
          </p>
        </div>
      </div>
    </section>
  )
}
