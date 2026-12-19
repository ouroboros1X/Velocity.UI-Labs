"use client"

import { useState } from "react"
import { GrainWave } from "@/components/spectrumui/grain-wave"

export default function GrainWaveDemo() {
  const [paused, setPaused] = useState(false)
  const [count, setCount] = useState(25)
  const [pull, setPull] = useState(-.6)
  return <div className="w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0a]">
    <GrainWave height={300} waveCount={count} cursorPull={pull} paused={paused} grainIntensity={34} cursorInteraction>
      <div className="max-w-md px-6 text-center text-white"><p className="text-xs uppercase tracking-[.24em] text-white/55">Texture with a pulse</p><h2 className="mt-3 text-3xl font-semibold">Color in a moving thread.</h2><p className="mt-2 text-sm text-white/60">Move the pointer to bend the ribbon.</p></div>
    </GrainWave>
    <div className="flex flex-wrap items-center gap-3 border-t border-white/10 p-3 text-xs text-white/80 sm:px-4">
      <button type="button" onClick={() => setPaused(v => !v)} aria-pressed={paused} className="rounded-lg border border-white/15 px-3 py-2 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300">{paused ? "Resume" : "Pause"}</button>
      <label className="flex items-center gap-2">Threads <input type="range" min="8" max="48" step="1" value={count} onChange={e => setCount(Number(e.target.value))} /></label>
      <label className="ml-auto flex items-center gap-2">Pointer pull <input type="range" min="-1" max="1" step=".1" value={pull} onChange={e => setPull(Number(e.target.value))} /></label>
    </div>
  </div>
}
