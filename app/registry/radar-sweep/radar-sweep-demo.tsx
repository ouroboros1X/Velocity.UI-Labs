"use client"

import { useState } from "react"
import { RadarSweep } from "@/components/spectrumui/radar-sweep"

export default function RadarSweepDemo() {
  const [paused, setPaused] = useState(false)
  return (
    <div className="w-full overflow-hidden rounded-xl border border-emerald-500/20 bg-[#040b07]">
      <RadarSweep height={320} paused={paused}>
        <div className="px-6 text-center text-white">
          <p className="font-mono text-xs uppercase tracking-[.22em] text-emerald-300/80">Radar Sweep</p>
          <h2 className="mt-2 text-2xl font-semibold">Click anywhere to drop a ping</h2>
        </div>
      </RadarSweep>
      <div className="flex justify-end border-t border-white/10 p-3">
        <button
          type="button"
          onClick={() => setPaused((v) => !v)}
          aria-pressed={paused}
          className="rounded-md border border-white/15 px-3 py-1.5 text-xs text-white"
        >
          {paused ? "Resume" : "Pause"}
        </button>
      </div>
    </div>
  )
}
