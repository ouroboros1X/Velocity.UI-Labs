"use client"

import { CircleStack, type CircleStackItem } from "@/components/spectrumui/circle-stack"
import { useState } from "react"

const discs: CircleStackItem[] = [
  { id: "one", image: "/product/product2.jpg", alt: "Blue architectural form" },
  { id: "two", image: "/product/product3.jpg", alt: "Colorful sculptural composition" },
  { id: "three", image: "/product/product5.jpg", alt: "Abstract blue sculpture" },
  { id: "four", image: "/product/product6.jpg", alt: "Editorial photograph" },
]

export default function CircleStackDemo() {
  const [paused, setPaused] = useState(false)
  const [active, setActive] = useState(0)
  return <div className="grid w-full gap-3 overflow-hidden rounded-2xl border border-white/10 bg-[#101014] p-3 text-white sm:grid-cols-[minmax(0,1fr)_160px]">
    <CircleStack items={discs} paused={paused} size={340} tilt={58} stackGap={34} surfaceColor="#23232a" borderColor="#d4d4d8" onActiveChange={setActive} aria-label="Rotating image discs" />
    <div className="flex flex-row flex-wrap items-center gap-3 px-2 text-xs text-white/80 sm:flex-col sm:items-stretch sm:pt-5">
      <button type="button" onClick={() => setPaused(value => !value)} aria-pressed={paused} className="rounded-lg border border-white/15 px-3 py-2 hover:bg-white/10">{paused ? "Resume" : "Pause"} cycling</button>
      <span aria-live="polite" className="text-white/50">Disc {active + 1} of {discs.length}</span>
      <span className="text-white/45">Select a disc or use arrow keys</span>
    </div>
  </div>
}
