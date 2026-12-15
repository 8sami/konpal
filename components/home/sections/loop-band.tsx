"use client"

import dynamic from "next/dynamic"

const TextLoop = dynamic(() => import("@/components/home/text-loop"), {
  ssr: false,
  loading: () => (
    <div className="text-loop text-loop--loading" aria-hidden="true" />
  ),
})

export function LoopBand() {
  return (
    <div className="loop-band">
      <TextLoop
        text="green today, greener tomorrow"
        separator="·"
        ribbonColor="var(--charcoal)"
        color="var(--ivory)"
        uppercase={false}
        curviness={50}
      />
    </div>
  )
}
