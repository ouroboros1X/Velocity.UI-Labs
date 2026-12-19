"use client"

import { useState } from "react"
import { AxialBeam } from "@/components/spectrumui/axial-beam"

const modes = ["fan", "field", "falling", "nexus"] as const

export default function AxialBeamDemo() {
  const [mode, setMode] = useState<(typeof modes)[number]>("fan")
  return (
    <div className="w-full overflow-hidden rounded-xl border border-white/10 bg-[#06040d]">
      <AxialBeam
        height={320}
        mode={mode}
        rays={mode === "falling" ? 28 : mode === "nexus" ? 18 : 12}
        spread={38}
        interactive
        haze={1.2}
      >
        <div className="px-6 text-center text-white">
          <p className="text-xs uppercase tracking-[.22em] text-white/60">Axial Beam · {mode}</p>
          <h2 className="mt-3 text-3xl font-semibold">Light finds a way.</h2>
        </div>
      </AxialBeam>
      <div className="flex flex-wrap gap-2 border-t border-white/10 p-3">
        {modes.map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            aria-pressed={mode === m}
            className="rounded-md border border-white/15 px-3 py-1.5 text-xs capitalize text-white data-[active=true]:bg-white data-[active=true]:text-black"
            data-active={mode === m}
          >
            {m}
          </button>
        ))}
      </div>
    </div>
  )
}
