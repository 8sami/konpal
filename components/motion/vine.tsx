"use client"

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"
import Image from "next/image"

type VineProps = {
  src: string
  className?: string
  sizes: string
  priority?: boolean
  /** Pixels travelled over the first 900px of page scroll. */
  drift?: number
  /** Degrees rotated over the first 900px of page scroll. */
  twist?: number
  /** Mirror the artwork horizontally. */
  flip?: boolean
}

const SCROLL_RANGE = [0, 900]

/**
 * Decorative vine that drifts and rotates as the page scrolls.
 * Uses motion values only, so scrolling never triggers a React render.
 */
export function Vine({
  src,
  className = "",
  sizes,
  priority = false,
  drift = 80,
  twist = 6,
  flip = false,
}: VineProps) {
  const reduceMotion = useReducedMotion()
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, SCROLL_RANGE, [0, drift])
  const rotate = useTransform(scrollY, SCROLL_RANGE, [0, twist])

  return (
    <motion.div
      aria-hidden="true"
      className={`vine ${className}`}
      style={reduceMotion ? undefined : { y, rotate }}
    >
      <Image
        alt=""
        className="vine-image"
        height={512}
        loading={priority ? "eager" : "lazy"}
        sizes={sizes}
        src={src}
        style={flip ? { transform: "scaleX(-1)" } : undefined}
        width={512}
      />
    </motion.div>
  )
}
