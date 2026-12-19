"use client"

import { SpectralTiles, type SpectralTilesHandle } from "@/components/spectrumui/spectral-tiles"
import { useRef, useState } from "react"

export default function SpectralTilesDemo() {
  const ref = useRef<SpectralTilesHandle>(null)
  const [paused, setPaused] = useState(false)
  const [interactive, setInteractive] = useState(true)
  return <div className="w-full overflow-hidden rounded-2xl border border-white/10 bg-[#080a10]">
    <SpectralTiles ref={ref} height={350} grid={14} color="#354d96" glowColor="#c9e4ff" backgroundColor="#080a10" lights={4} lightIntensity={.75} interactive={interactive} ripple intro paused={paused}>
      <div className="px-5 text-center text-white drop-shadow-lg"><p className="text-[10px] uppercase tracking-[.25em] text-white/65">Light beneath the surface</p><h2 className="mt-2 text-3xl font-semibold">A floor of quiet light.</h2></div>
    </SpectralTiles>
    <div className="flex flex-wrap items-center gap-3 border-t border-white/10 p-3 text-xs text-white/80 sm:px-4">
      <button type="button" onClick={() => ref.current?.replay()} className="rounded-lg border border-white/15 px-3 py-2 hover:bg-white/10">Replay intro</button>
      <button type="button" onClick={() => setInteractive(value => !value)} aria-pressed={interactive} className="rounded-lg border border-white/15 px-3 py-2 hover:bg-white/10">Pointer {interactive ? "on" : "off"}</button>
      <button type="button" onClick={() => setPaused(value => !value)} aria-pressed={paused} className="rounded-lg border border-white/15 px-3 py-2 hover:bg-white/10">{paused ? "Resume" : "Pause"}</button>
      <span className="text-white/50">Move to lift tiles; click to send a ripple</span>
    </div>
  </div>
}
