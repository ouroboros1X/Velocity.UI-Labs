"use client"

import { useState } from "react"
import { GlowingRidges } from "@/components/spectrumui/glowing-ridges"

export default function GlowingRidgesDemo() {
  const [paused, setPaused] = useState(false)
  const [layers, setLayers] = useState(10)
  const [ink, setInk] = useState(false)
  return <div className="w-full overflow-hidden rounded-2xl border border-white/10 bg-[#111116]">
    <GlowingRidges height={310} blend={ink ? "ink" : "add"} theme={ink ? "light" : "dark"} backgroundColor={ink ? "#f4f1f7" : "#111116"} colorA="#ff7a3d" colorB="#40dcf4" colorC="#ce6af0" layers={layers} cursorInteraction={!paused} paused={paused}>
      <div className="px-6 text-center" style={{ color: ink ? "#19131f" : "white" }}><p className="text-xs uppercase tracking-[.24em] opacity-60">Iridescent study</p><h2 className="mt-3 text-3xl font-semibold">Light, folded into motion.</h2><p className="mt-2 text-sm opacity-60">Move your pointer across the ridges.</p></div>
    </GlowingRidges>
    <div className="flex flex-wrap items-center gap-2 border-t border-current/10 px-3 py-3 text-xs sm:px-4">
      <button type="button" onClick={() => setPaused(v => !v)} aria-pressed={paused} className="rounded-lg border border-current/20 px-3 py-2 hover:bg-current/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">{paused ? "Resume" : "Pause"}</button>
      <button type="button" onClick={() => setInk(v => !v)} aria-pressed={ink} className="rounded-lg border border-current/20 px-3 py-2 hover:bg-current/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">{ink ? "Additive theme" : "Ink theme"}</button>
      <label className="ml-auto flex items-center gap-2">Layers <input type="range" aria-label="Ridge layers" min="3" max="15" value={layers} onChange={e => setLayers(Number(e.target.value))} /></label>
    </div>
  </div>
}
