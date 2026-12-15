"use client"

import { useRef } from "react"
import { Minus, Plus } from "lucide-react"

import { faqItems } from "@/data/faq"
import { gsap, useGSAP } from "@/lib/gsap"

export function Faq() {
  const rootRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const root = rootRef.current
      if (!root) return

      const mm = gsap.matchMedia()

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".faq-reveal", {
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
      id="faq"
      className="section section-cream !py-24 faq"
      aria-labelledby="faq-title"
    >
      <div className="container">
        <div className="faq-intro faq-reveal">
          <h2 id="faq-title" className="mt-2">
            Questions, answered.
          </h2>
        </div>

        <div className="faq-list">
          {faqItems.map((item, index) => (
            <details
              className="faq-item faq-reveal"
              key={item.question}
              id={`faq-${index}`}
            >
              <summary className="faq-toggle">
                <h3>{item.question}</h3>
                <span className="faq-icon" aria-hidden="true">
                  <Plus className="faq-icon-plus" strokeWidth={1.5} />
                  <Minus className="faq-icon-minus" strokeWidth={1.5} />
                </span>
              </summary>
              <div className="faq-panel">
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
