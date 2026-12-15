"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

import { MenuOverlay } from "@/components/sections/MenuOverlay"
import { UnderlineLink } from "@/components/ui/underline-link"
import { navLinks, primaryCta } from "@/data/site"
import { useScrolled } from "@/lib/use-scrolled"

export function Navbar() {
  const scrolled = useScrolled(120)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState("")

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter((element): element is HTMLElement => element !== null)

    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        }
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0 }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <header
        className="navbar"
        data-state={scrolled ? "scrolled" : "over-hero"}
      >
        <div className="navbar-inner">
          <a className="navbar-brand" href="#top" aria-label="Konpal home">
            <Image
              src="/logo/konpal-logo.png"
              alt=""
              width={778}
              height={182}
              className="navbar-logo"
            />
          </a>

          <nav className="nav-links" aria-label="Primary">
            {navLinks.map((link, index) => (
              <UnderlineLink
                key={link.href}
                href={link.href}
                className="nav-link"
                variant={index}
                aria-current={active === link.href ? "location" : undefined}
              >
                {link.label}
              </UnderlineLink>
            ))}
          </nav>

          <a
            className="btn btn-primary btn-sm navbar-cta navbar-cta-desktop"
            href="#plant"
            data-plant-trigger
          >
            {primaryCta}
          </a>
          <a
            className="btn btn-primary btn-sm navbar-cta navbar-cta-mobile"
            href="#plant"
            data-plant-trigger
          >
            {primaryCta}
          </a>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="menu-dialog"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </header>
      <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}
