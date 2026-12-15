"use client"

import Image from "next/image"

import { useScrolled } from "@/lib/use-scrolled"

export function HeroLogo() {
  const scrolled = useScrolled(120)

  return (
    <a
      className="hero-logo"
      href="#top"
      aria-label="Konpal home"
      data-scrolled={scrolled ? "true" : "false"}
    >
      <Image
        src="/logo/konpal-logo-white.webp"
        alt=""
        width={780}
        height={184}
        className="hero-logo__image"
      />
    </a>
  )
}
