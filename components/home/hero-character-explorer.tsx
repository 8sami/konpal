"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"

import type { CSSProperties } from "react"

const explorationStops = [0.045, 0.13, 0.27, 0.38, 0.62, 0.73, 0.87, 0.955]

export function HeroCharacterExplorer() {
  const characterRef = useRef<HTMLDivElement>(null)
  const [motion, setMotion] = useState<
    "idle" | "walking" | "hopping" | "curious"
  >("idle")
  const [facing, setFacing] = useState(1)

  useEffect(() => {
    const character = characterRef.current
    const hero = character?.closest<HTMLElement>(".hero-section")
    const showcase = character?.parentElement

    if (!character || !hero || !showcase) return

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (reducedMotion.matches) return

    let timer = 0
    let currentStop =
      (character.getBoundingClientRect().left +
        character.offsetWidth / 2 -
        hero.getBoundingClientRect().left) /
      hero.clientWidth
    let targetStop = currentStop
    let duration = 0

    const getPotStop = () => {
      const pot = showcase.querySelector<HTMLElement>(".hero-sapling")
      if (!pot) return 0.5

      const potBounds = pot.getBoundingClientRect()
      const characterWidth = character.getBoundingClientRect().width
      return (
        (potBounds.left -
          hero.getBoundingClientRect().left -
          characterWidth * 0.38) /
        hero.clientWidth
      )
    }

    const placeAt = (stop: number, animate: boolean) => {
      const heroBounds = hero.getBoundingClientRect()
      const characterBounds = character.getBoundingClientRect()
      const desiredCenter = heroBounds.width * stop
      const left = Math.min(
        heroBounds.width - characterBounds.width - 8,
        Math.max(8, desiredCenter - characterBounds.width / 2)
      )
      const offset = left + characterBounds.width - heroBounds.width / 2

      character.style.setProperty("--explorer-offset", `${offset}px`)
      character.style.setProperty(
        "--explorer-duration",
        animate ? `${duration}ms` : "0ms"
      )
    }

    const onResize = () => placeAt(currentStop, false)
    window.addEventListener("resize", onResize)

    const chooseNextStop = () => {
      const potStop = getPotStop()
      const candidates = [...explorationStops, potStop].filter(
        (stop) => Math.abs(stop - currentStop) > 0.08
      )

      // Every so often, revisit the pot before choosing another flower.
      const next =
        Math.random() < 0.24
          ? potStop
          : (candidates[Math.floor(Math.random() * candidates.length)] ??
            potStop)
      targetStop = next
      setFacing(next < currentStop ? -1 : 1)
      const walkNextStep = () => {
        const remaining = (targetStop - currentStop) * hero.clientWidth
        const step = Math.min(Math.abs(remaining), 14 + Math.random() * 10)
        const stepStop =
          Math.abs(remaining) <= step
            ? targetStop
            : currentStop + (Math.sign(remaining) * step) / hero.clientWidth

        duration = 340 + Math.random() * 120
        setMotion("walking")
        placeAt(stepStop, true)

        timer = window.setTimeout(() => {
          currentStop = stepStop
          if (stepStop !== targetStop) {
            timer = window.setTimeout(walkNextStep, 80 + Math.random() * 120)
            return
          }

          setMotion(Math.random() < 0.78 ? "curious" : "idle")
          timer = window.setTimeout(chooseNextStop, 850 + Math.random() * 1850)
        }, duration)
      }

      if (Math.random() < 0.18) {
        setMotion("hopping")
        timer = window.setTimeout(walkNextStep, 720)
      } else {
        walkNextStep()
      }
    }

    timer = window.setTimeout(chooseNextStop, 1100 + Math.random() * 1000)

    const onMotionPreferenceChange = () => {
      window.clearTimeout(timer)
      if (reducedMotion.matches) {
        character.style.setProperty("--explorer-duration", "0ms")
        setMotion("idle")
      } else {
        timer = window.setTimeout(chooseNextStop, 1100 + Math.random() * 1000)
      }
    }
    reducedMotion.addEventListener("change", onMotionPreferenceChange)

    return () => {
      window.clearTimeout(timer)
      window.removeEventListener("resize", onResize)
      reducedMotion.removeEventListener("change", onMotionPreferenceChange)
    }
  }, [])

  const style = { "--explorer-facing": facing } as CSSProperties

  return (
    <div
      aria-hidden="true"
      className={`hero-character is-${motion}`}
      ref={characterRef}
      style={style}
    >
      <span className="hero-character-facing">
        <Image
          alt=""
          className="hero-character-image"
          height={347}
          loading="eager"
          sizes="(max-width: 48rem) 20vw, 10vw"
          src="/hero-character.webp"
          width={271}
        />
      </span>
    </div>
  )
}
