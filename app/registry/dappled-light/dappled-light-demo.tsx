"use client"

import { useRef, useState } from "react"
import { DappledLight, type DappledLightHandle } from "@/components/spectrumui/dappled-light"

export default function DappledLightDemo() {
  const lightRef = useRef<DappledLightHandle>(null)
  const [windowMode, setWindowMode] = useState<"auto" | "on" | "off">("auto")
  const [paused, setPaused] = useState(false)

  return (
    <div className="w-full overflow-hidden rounded-xl border border-white/10 bg-[#1a1f1c]">
      <DappledLight ref={lightRef} height={320} window={windowMode} paused={paused}>
        <div className="px-6 text-center text-white">
          <p className="text-xs uppercase tracking-[.24em] text-amber-100/70">Dappled Light</p>
          <h2 className="mt-3 text-3xl font-semibold">Afternoon canopy.</h2>
          <p className="mt-2 text-sm text-white/70">Move your pointer to stir a gentle breeze.</p>
        </div>
      </DappledLight>
      <div className="flex flex-wrap gap-2 border-t border-white/10 p-3">
        <button
          type="button"
          onClick={() => lightRef.current?.gust(1.4)}
          className="rounded-md border border-white/15 px-3 py-1.5 text-xs text-white"
        >
          Gust
        </button>
        <button
          type="button"
          onClick={() => lightRef.current?.replay()}
          className="rounded-md border border-white/15 px-3 py-1.5 text-xs text-white"
        >
          Replay
        </button>
        <button
          type="button"
          onClick={() => setWindowMode((m) => (m === "auto" ? "off" : m === "off" ? "on" : "auto"))}
          className="rounded-md border border-white/15 px-3 py-1.5 text-xs text-white"
        >
          Mullions: {windowMode}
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
