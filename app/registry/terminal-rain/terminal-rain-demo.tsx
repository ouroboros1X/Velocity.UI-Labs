"use client"

import { useState } from "react"
import { TerminalRain } from "@/components/spectrumui/terminal-rain"

const MODES = ["rain", "stream", "sonar"] as const

export default function TerminalRainDemo() {
  const [mode, setMode] = useState<(typeof MODES)[number]>("rain")
  const [paused, setPaused] = useState(false)

  return (
    <div className="w-full overflow-hidden rounded-xl border border-emerald-500/20 bg-[#040806]">
      <TerminalRain height={300} mode={mode} paused={paused}>
        <div className="px-6 text-center text-white">
          <p className="font-mono text-xs uppercase tracking-[.22em] text-emerald-300/80">Terminal Rain · {mode}</p>
          <h2 className="mt-2 text-2xl font-semibold">Glyph telemetry field</h2>
        </div>
      </TerminalRain>
      <div className="flex flex-wrap gap-2 border-t border-white/10 p-3">
        {MODES.map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            aria-pressed={mode === m}
            data-active={mode === m}
            className="rounded-md border border-white/15 px-3 py-1.5 text-xs capitalize text-white data-[active=true]:bg-white data-[active=true]:text-black"
          >
            {m}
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
