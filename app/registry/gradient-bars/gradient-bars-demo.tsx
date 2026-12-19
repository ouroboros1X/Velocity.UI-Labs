"use client"

import { useState } from "react"
import { GradientBars } from "@/components/spectrumui/gradient-bars"

const modes = ["bars", "chroma-blinds", "rolling-blinds", "shadow-bars"] as const

export default function GradientBarsDemo() {
  const [mode, setMode] = useState<(typeof modes)[number]>("bars")
  const [count, setCount] = useState(8)
  const [paused, setPaused] = useState(false)
  return (
    <div className="w-full overflow-hidden rounded-xl border border-white/10 bg-slate-950">
      <GradientBars
        height={300}
        mode={mode}
        barCount={count}
        paused={paused}
        cursorInteraction
        speed={0.25}
        color="#c4e8ff"
        backgroundColor="#070b13"
        gradientPower={0.36}
        balance={0.18}
      >
        <div className="px-5 text-center text-white">
          <p className="text-xs uppercase tracking-[.24em] text-cyan-100/60">Gradient Bars</p>
          <h2 className="mt-3 text-3xl font-semibold">Find your rhythm.</h2>
          <p className="mt-2 text-sm text-white/60">Move your pointer to shift light and slats.</p>
        </div>
      </GradientBars>
      <div className="flex flex-wrap gap-2 border-t border-white/10 p-3">
        {modes.map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            aria-pressed={mode === m}
            data-active={mode === m}
            className="rounded-md border border-white/15 px-3 py-1.5 text-xs text-white data-[active=true]:bg-white data-[active=true]:text-black"
          >
            {m}
          </button>
        ))}
        <button type="button" onClick={() => setCount((v) => (v === 8 ? 16 : 8))} className="rounded-md border border-white/15 px-3 py-1.5 text-xs text-white">
          Bars: {count}
        </button>
        <button type="button" onClick={() => setPaused((v) => !v)} aria-pressed={paused} className="rounded-md border border-white/15 px-3 py-1.5 text-xs text-white">
          {paused ? "Resume" : "Pause"}
        </button>
      </div>
    </div>
  )
}
