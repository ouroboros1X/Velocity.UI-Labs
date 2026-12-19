"use client"

import { useRef, useState } from "react"
import { FlamePaths, type FlamePathsHandle } from "@/components/spectrumui/flame-paths"

export default function FlamePathsDemo() {
  const flameRef = useRef<FlamePathsHandle>(null)
  const [origin, setOrigin] = useState<"bottom" | "top">("bottom")
  const [paused, setPaused] = useState(false)

  return (
    <div className="w-full overflow-hidden rounded-xl border border-white/10 bg-[#060409]">
      <FlamePaths ref={flameRef} height={320} origin={origin} paused={paused}>
        <div className="px-6 text-center text-white">
          <p className="text-xs uppercase tracking-[.24em] text-orange-200/70">Flame Paths</p>
          <h2 className="mt-3 text-3xl font-semibold">Ignite the surface.</h2>
          <p className="mt-2 text-sm text-white/70">Hover to fan gusts or click to flare up.</p>
        </div>
      </FlamePaths>
      <div className="flex flex-wrap gap-2 border-t border-white/10 p-3">
        <button
          type="button"
          onClick={() => flameRef.current?.flare(1.5, 0.5)}
          className="rounded-md border border-white/15 px-3 py-1.5 text-xs text-white"
        >
          Flare
        </button>
        <button
          type="button"
          onClick={() => setOrigin((o) => (o === "bottom" ? "top" : "bottom"))}
          className="rounded-md border border-white/15 px-3 py-1.5 text-xs text-white"
        >
          Origin: {origin}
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
