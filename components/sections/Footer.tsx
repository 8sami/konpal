"use client"

import { useRef } from "react"
import { ArrowUpRight } from "lucide-react"

import { Logo } from "@/components/ui/logo"
import { UnderlineLink } from "@/components/ui/underline-link"
import {
  contactEmail,
  navLinks,
  primaryCta,
  socials,
  tagline,
} from "@/data/site"
import { gsap, useGSAP } from "@/lib/gsap"

export function Footer() {
  const rootRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const root = rootRef.current
      if (!root) return

      const mm = gsap.matchMedia()

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".footer-reveal", {
          y: 24,
          autoAlpha: 0,
          duration: 0.6,
          ease: "power2.out",
          stagger: 0.1,
          scrollTrigger: { trigger: root, start: "top 85%", once: true },
        })
      })

      return () => mm.revert()
    },
    { scope: rootRef }
  )

  return (
    <footer ref={rootRef} className="footer section-charcoal" id="contact">
      <div className="container">
        <div className="footer-top">
          <div className="footer-intro footer-reveal">
            <p className="footer-tagline">
              Planting trees as continuous charity.
            </p>
            <p className="footer-tagline-sub">{tagline}</p>
          </div>

          <a
            className="btn btn-primary footer-cta footer-reveal"
            href="#plant"
            data-plant-trigger
          >
            {primaryCta}
          </a>
        </div>

        <div className="footer-wordmark footer-reveal">
          <Logo className="footer-wordmark-logo" />
        </div>

        <div className="footer-bottom footer-reveal">
          <nav aria-label="Footer" className="footer-links">
            {navLinks.map((link, index) => (
              <UnderlineLink
                key={link.href}
                href={link.href}
                className="footer-link"
                variant={index + 1}
              >
                {link.label}
              </UnderlineLink>
            ))}
            <UnderlineLink
              className="footer-link"
              href={`mailto:${contactEmail}`}
              variant={5}
              prefetch={false}
            >
              {contactEmail}
            </UnderlineLink>
            {socials.map((social, index) => (
              <UnderlineLink
                key={social.href}
                href={social.href}
                className="footer-link footer-link--external"
                variant={index + 3}
                prefetch={false}
              >
                {social.label}
                <ArrowUpRight
                  className="footer-link-icon"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </UnderlineLink>
            ))}
          </nav>

          <span className="footer-copyright">© 2026 Konpal</span>
        </div>
      </div>
    </footer>
  )
}
