"use client"

import {
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react"

import { gsap } from "@/lib/gsap"

const VIEW_W = 1200
const VIEW_H = 520
const CY = VIEW_H / 2
const EDGE_PAD = 6
const RIBBON_WIDTH = 86
const SPEED = 90
const FONT_SIZE = 46
const FONT_WEIGHT = 800
const LETTER_SPACING = 2

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect

const wrap = (value: number, length: number) =>
  ((value % length) + length) % length

interface TextLoopProps {
  text: string
  separator?: string
  ribbonColor?: string
  color?: string
  uppercase?: boolean
  curviness?: number
}

export default function TextLoop({
  text,
  separator = "·",
  ribbonColor = "var(--charcoal)",
  color = "var(--ivory)",
  uppercase = false,
  curviness = 90,
}: TextLoopProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const pathRef = useRef<SVGPathElement>(null)
  const measureRef = useRef<SVGTextElement>(null)
  const headRef = useRef<SVGTextPathElement>(null)
  const tailRef = useRef<SVGTextPathElement>(null)
  const progressRef = useRef(0)

  const [metrics, setMetrics] = useState({ length: 0, reps: 1 })

  const pathId = `text-loop-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`

  const d = useMemo(() => {
    const c = Math.max(0, curviness)
    const room = Math.max(20, CY - RIBBON_WIDTH / 2 - EDGE_PAD)
    const amplitude = Math.min(c * 2.2, room * 2)
    return `M -320 ${CY} Q -160 ${CY - amplitude} 0 ${CY} T 320 ${CY} T 640 ${CY} T 960 ${CY} T 1280 ${CY} T ${VIEW_W + 320} ${CY}`
  }, [curviness])

  const unit = useMemo(() => {
    const base = uppercase ? text.toUpperCase() : text
    const gap = separator ? `\u00A0${separator}\u00A0` : "\u00A0\u00A0\u00A0"
    return `${base}${gap}`
  }, [text, separator, uppercase])

  const textStyle: CSSProperties = useMemo(
    () => ({
      fontSize: `${FONT_SIZE}px`,
      fontWeight: FONT_WEIGHT,
      letterSpacing: `${LETTER_SPACING}px`,
    }),
    []
  )

  useIsomorphicLayoutEffect(() => {
    const pathEl = pathRef.current
    const measureEl = measureRef.current
    if (!pathEl || !measureEl) return undefined

    let cancelled = false

    const measure = () => {
      if (cancelled) return

      let length = 0
      let unitWidth = 0
      try {
        length = pathEl.getTotalLength()
        unitWidth = measureEl.getComputedTextLength()
      } catch {
        return
      }
      if (!length || !unitWidth) return

      const reps = Math.max(1, Math.round(length / unitWidth))
      setMetrics((prev) =>
        prev.length === length && prev.reps === reps
          ? prev
          : { length, reps }
      )
    }

    measure()
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(measure).catch(() => {})
    }

    return () => {
      cancelled = true
    }
  }, [d, unit])

  useIsomorphicLayoutEffect(() => {
    const head = headRef.current
    const tail = tailRef.current
    const root = rootRef.current
    const { length } = metrics
    if (!head || !tail || !root || !length) return undefined

    let travel = progressRef.current * length

    const apply = () => {
      const offset = wrap(travel, length)
      progressRef.current = offset / length
      head.setAttribute("startOffset", String(offset))
      tail.setAttribute("startOffset", String(offset - length))
    }

    apply()

    const mm = gsap.matchMedia()

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      let running = false

      const tick = (_time: number, deltaMs: number) => {
        travel += SPEED * Math.min(0.05, deltaMs / 1000)
        apply()
      }

      const start = () => {
        if (running) return
        running = true
        gsap.ticker.add(tick)
      }

      const stop = () => {
        if (!running) return
        running = false
        gsap.ticker.remove(tick)
      }

      const observer =
        typeof IntersectionObserver !== "undefined"
          ? new IntersectionObserver(([entry]) => {
              if (entry.isIntersecting) start()
              else stop()
            })
          : null

      if (observer) observer.observe(root)
      else start()

      return () => {
        observer?.disconnect()
        stop()
      }
    })

    return () => mm.revert()
  }, [metrics])

  const loopText = unit.repeat(metrics.reps)

  return (
    <div ref={rootRef} className="text-loop">
      <svg
        className="text-loop-svg"
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label={text}
      >
        <text
          ref={measureRef}
          className="text-loop-measure"
          style={textStyle}
          aria-hidden="true"
        >
          {unit}
        </text>

        <path
          ref={pathRef}
          id={pathId}
          d={d}
          fill="none"
          stroke={ribbonColor}
          strokeWidth={RIBBON_WIDTH}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <text
          className="text-loop-text"
          style={textStyle}
          fill={color}
          dominantBaseline="central"
          aria-hidden="true"
          textLength={metrics.length || undefined}
          lengthAdjust="spacing"
        >
          <textPath ref={headRef} href={`#${pathId}`} startOffset={0}>
            {loopText}
          </textPath>
        </text>

        <text
          className="text-loop-text"
          style={textStyle}
          fill={color}
          dominantBaseline="central"
          aria-hidden="true"
          textLength={metrics.length || undefined}
          lengthAdjust="spacing"
        >
          <textPath ref={tailRef} href={`#${pathId}`} startOffset={0}>
            {loopText}
          </textPath>
        </text>
      </svg>
    </div>
  )
}
