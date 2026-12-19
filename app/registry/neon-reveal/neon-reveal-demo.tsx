"use client"

import { useRef, useState } from "react"
import { NeonReveal, type NeonRevealHandle } from "@/components/spectrumui/neon-reveal"

export default function NeonRevealDemo() {
  const neonRef = useRef<NeonRevealHandle>(null)
  const [mirrored, setMirrored] = useState(false)

  return (
    <div className="w-full overflow-hidden rounded-xl border border-white/10 bg-[#070911]">
      <NeonReveal ref={neonRef} height={300} mirrored={mirrored}>
        <div className="px-6 text-center text-white">
          <p className="text-xs uppercase tracking-[.24em] text-sky-200/70">Neon Reveal</p>
          <h2 className="mt-3 text-3xl font-semibold">Ignite the stage.</h2>
          <p className="mt-2 text-sm text-white/70">Gas-discharge ignition illuminating foreground content.</p>
        </div>
      </NeonReveal>
      <div className="flex flex-wrap gap-2 border-t border-white/10 p-3">
        <button
          type="button"
          onClick={() => neonRef.current?.replay()}
          className="rounded-md border border-white/15 px-3 py-1.5 text-xs text-white"
        >
          Replay ignition
        </button>
        <button
          type="button"
          onClick={() => setMirrored((v) => !v)}
          aria-pressed={mirrored}
          className="rounded-md border border-white/15 px-3 py-1.5 text-xs text-white"
        >
          {mirrored ? "Single tube" : "Mirrored tubes"}
        </button>
      </div>
    </div>
  )
}
