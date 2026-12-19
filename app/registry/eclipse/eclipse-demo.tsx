"use client"

import { useState } from "react"
import { Eclipse } from "@/components/spectrumui/eclipse"

const shapes = ["circle", "blob", "hexagon", "diamond"] as const

export default function EclipseDemo() {
  const [shape, setShape] = useState<(typeof shapes)[number]>("circle")
  const [paused, setPaused] = useState(false)

  return (
    <div className="w-full overflow-hidden rounded-xl border border-white/10 bg-[#06060b]">
      <Eclipse height={320} shape={shape} paused={paused}>
        <div className="px-6 text-center text-white">
          <p className="text-xs uppercase tracking-[.24em] text-amber-200/70">Eclipse</p>
          <h2 className="mt-3 text-3xl font-semibold">Solar corona.</h2>
          <p className="mt-2 text-sm text-white/70">Click to pulse the corona flare.</p>
        </div>
      </Eclipse>
      <div className="flex flex-wrap gap-2 border-t border-white/10 p-3">
        {shapes.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setShape(s)}
            aria-pressed={shape === s}
            data-active={shape === s}
            className="rounded-md border border-white/15 px-3 py-1.5 text-xs capitalize text-white data-[active=true]:bg-white data-[active=true]:text-black"
          >
            {s}
          </button>
        ))}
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
