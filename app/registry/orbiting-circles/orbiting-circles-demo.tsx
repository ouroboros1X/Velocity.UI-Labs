"use client"

import { OrbitingCircles, type OrbitCircleItem } from "@/components/spectrumui/orbiting-circles"
import { useState } from "react"

const portraits: OrbitCircleItem[][] = [
  ["/product/product1.jpg", "/product/product2.jpg", "/product/product3.jpg"].map((src, i) => ({ src, alt: `Portrait ${i + 1}`, label: ["Studio", "Field", "Archive"][i] })),
  ["/product/product4.jpg", "/product/product5.jpg", "/product/product6.jpg", "/product/product1.jpg", "/product/product2.jpg", "/product/product3.jpg"].map((src, i) => ({ src, alt: `Portrait ${i + 4}`, label: `Member ${i + 1}` })),
  ["/product/product2.jpg", "/product/product3.jpg", "/product/product4.jpg", "/product/product5.jpg", "/product/product6.jpg", "/product/product1.jpg"].map((src, i) => ({ src, alt: `Portrait ${i + 10}`, label: `Contributor ${i + 1}` })),
]

export default function OrbitingCirclesDemo() {
  const [paused, setPaused] = useState(false)
  const [showPaths, setShowPaths] = useState(true)
  return <div className="w-full overflow-hidden rounded-2xl border border-white/10 bg-[#121318] text-white">
    <OrbitingCircles rows={portraits} circleSize={46} baseRadius={68} orbitGap={67} rotationDuration={32} rowDelay={4} alternateDirection fadeMode="out" fadeOpacity={.18} magnify={.18} paused={paused} showPaths={showPaths} pathColor="#aeb8cb" borderColor="#f4f5f8" aria-label="Orbiting team portraits" />
    <div className="flex flex-wrap items-center justify-center gap-3 border-t border-white/10 p-3 text-xs text-white/80">
      <button type="button" onClick={() => setPaused(value => !value)} aria-pressed={paused} className="rounded-lg border border-white/15 px-3 py-2 hover:bg-white/10">{paused ? "Resume" : "Pause"}</button>
      <button type="button" onClick={() => setShowPaths(value => !value)} aria-pressed={showPaths} className="rounded-lg border border-white/15 px-3 py-2 hover:bg-white/10">Orbit paths {showPaths ? "on" : "off"}</button>
      <span className="text-white/50">Hover an image for its label; drag a ring to spin it</span>
    </div>
  </div>
}
