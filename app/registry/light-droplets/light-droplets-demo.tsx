"use client"

import { useState } from "react"
import { LightDroplets } from "@/components/spectrumui/light-droplets"

export default function LightDropletsDemo() {
  const [chroma, setChroma] = useState(0.75)
  const [paused, setPaused] = useState(false)

  return (
    <div className="w-full overflow-hidden rounded-xl border border-white/10 bg-[#060810]">
      <LightDroplets height={320} chroma={chroma} paused={paused} count={72}>
        <div className="px-6 text-center text-white">
          <p className="text-xs uppercase tracking-[.24em] text-sky-200/70">Light Droplets</p>
          <h2 className="mt-3 text-3xl font-semibold">Luminous rain.</h2>
          <p className="mt-2 text-sm text-white/70">Move your pointer to illuminate passing streaks.</p>
        </div>
      </LightDroplets>
      <div className="flex flex-wrap gap-2 border-t border-white/10 p-3">
        <button
          type="button"
          onClick={() => setChroma((v) => (v > 0.2 ? 0 : 0.85))}
          className="rounded-md border border-white/15 px-3 py-1.5 text-xs text-white"
        >
          {chroma > 0.2 ? "Disable chroma" : "Enable chroma"}
        </button>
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
