"use client"

import { useRef, useState } from "react"
import { HorizonBloom, type HorizonBloomHandle } from "@/components/spectrumui/horizon-bloom"

export default function HorizonBloomDemo() {
  const bloomRef = useRef<HorizonBloomHandle>(null)
  const [paused, setPaused] = useState(false)

  return (
    <div className="w-full overflow-hidden rounded-xl border border-white/10 bg-[#04050c]">
      <HorizonBloom ref={bloomRef} height={320} paused={paused}>
        <div className="px-6 text-center text-white">
          <p className="text-xs uppercase tracking-[.24em] text-amber-200/70">Horizon Bloom</p>
          <h2 className="mt-3 text-3xl font-semibold">Orbital sunrise.</h2>
          <p className="mt-2 text-sm text-white/70">Click to intensify atmospheric limb scatter.</p>
        </div>
      </HorizonBloom>
      <div className="flex flex-wrap gap-2 border-t border-white/10 p-3">
        <button
          type="button"
          onClick={() => bloomRef.current?.bloom(1.6)}
          className="rounded-md border border-white/15 px-3 py-1.5 text-xs text-white"
        >
          Bloom surge
        </button>
        <button
          type="button"
          onClick={() => bloomRef.current?.replay()}
          className="rounded-md border border-white/15 px-3 py-1.5 text-xs text-white"
        >
          Replay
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
