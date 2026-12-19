"use client"

import { AuraBlob } from "@/components/spectrumui/aura-blob"
import { useState } from "react"

export default function AuraBlobDemo() {
  const [paused, setPaused] = useState(false)
  const [breathe, setBreathe] = useState(true)
  const [metallic, setMetallic] = useState(.35)
  return <div className="overflow-hidden rounded-xl border border-white/10 bg-[#111018]">
    <AuraBlob colors={["#ff5c8a", "#ffbd6f", "#926bff", "#50d9c7"]} layers={6} enableCursorMorph parallax breathe={breathe} metallic={metallic} paused={paused} style={{ minHeight: 320 }}>
      <div className="pointer-events-none relative z-10 px-6 text-center text-white"><p className="text-xs uppercase tracking-[.22em] text-white/55">Gradient field</p><h2 className="mt-3 text-3xl font-semibold">Soft color, in motion.</h2><p className="mt-2 text-sm text-white/60">Move your pointer to shape the light.</p></div>
    </AuraBlob>
    <div className="flex flex-wrap items-center gap-2 border-t border-white/10 px-3 py-3 text-xs text-white/80 sm:px-4">
      <button type="button" onClick={() => setPaused(value => !value)} aria-pressed={paused} className="rounded-lg border border-white/15 px-3 py-2 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-300">{paused ? "Resume" : "Pause"}</button>
      <button type="button" onClick={() => setBreathe(value => !value)} aria-pressed={breathe} className="rounded-lg border border-white/15 px-3 py-2 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-300">{breathe ? "Stop breathing" : "Breathe"}</button>
      <label className="ml-auto flex items-center gap-2">Metallic <input aria-label="Metallic highlight" type="range" min="0" max="1" step=".05" value={metallic} onChange={event => setMetallic(Number(event.target.value))} className="w-24 accent-pink-300" /></label>
    </div>
  </div>
}
