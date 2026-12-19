"use client"

import * as React from "react"
import { CosmicOrb, type CosmicOrbMode } from "@/components/spectrumui/cosmic-orb"

const modes: CosmicOrbMode[] = [
  "agentic-ball",
  "black-hole",
  "chrome-orbit",
  "fog-sphere",
  "photon-knot",
  "portal",
  "wireframe",
]

export default function CosmicOrbDemo() {
  const [mode, setMode] = React.useState<CosmicOrbMode>("agentic-ball")

  return (
    <div className="w-full space-y-3">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {modes.map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`rounded-full px-3 py-1 text-xs font-medium capitalize transition ${
              mode === m
                ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900"
                : "border border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-900"
            }`}
          >
            {m}
          </button>
        ))}
      </div>
      <CosmicOrb mode={mode} className="h-72 w-full rounded-2xl border border-neutral-800">
        <div className="rounded-xl border border-white/10 bg-black/45 px-4 py-2 text-center backdrop-blur-md">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-sky-300">Drag to Spin · {mode}</p>
        </div>
      </CosmicOrb>
    </div>
  )
}
