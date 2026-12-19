"use client"

import { GlassTiles } from "@/components/spectrumui/glass-tiles"
import { useState } from "react"

export default function GlassTilesDemo() {
  const [paused, setPaused] = useState(false)
  const [density, setDensity] = useState(4)
  return <div className="w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0c0d13]">
    <GlassTiles height={330} tileDensity={density} colorA="#6656df" colorB="#e34fce" grain={.08} cursorLight={.55} paused={paused}>
      <div className="px-5 text-center text-white drop-shadow-lg"><p className="text-[10px] uppercase tracking-[.25em] text-white/65">Reflected in motion</p><h2 className="mt-2 text-3xl font-semibold">Color, divided by light.</h2></div>
    </GlassTiles>
    <div className="flex flex-wrap items-center gap-4 border-t border-white/10 p-3 text-xs text-white/80 sm:px-4">
      <label className="flex items-center gap-2">Tile density <input aria-label="Tile density" type="range" min="2" max="8" value={density} onChange={event => setDensity(Number(event.target.value))} /></label>
      <button type="button" onClick={() => setPaused(value => !value)} aria-pressed={paused} className="rounded-lg border border-white/15 px-3 py-2 hover:bg-white/10">{paused ? "Resume" : "Pause"}</button>
      <span className="text-white/50">Move your pointer across the tiles</span>
    </div>
  </div>
}
