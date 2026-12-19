"use client"

import * as React from "react"
import { StarfieldCosmos, type StarfieldCosmosMode } from "@/components/spectrumui/starfield-cosmos"

const modes: StarfieldCosmosMode[] = [
  "astral-shell",
  "spiral-galaxy",
  "ring-field",
  "rotating-trails",
  "spectral-drape",
  "star-burst",
]

export default function StarfieldCosmosDemo() {
  const [mode, setMode] = React.useState<StarfieldCosmosMode>("astral-shell")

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
      <StarfieldCosmos mode={mode} className="h-80 w-full rounded-2xl border border-neutral-800">
        <div className="rounded-xl border border-white/10 bg-black/50 px-5 py-3 text-center backdrop-blur-md">
          <p className="text-xs font-semibold uppercase tracking-widest text-sky-300">Starfield Cosmos · {mode}</p>
          <p className="mt-1 text-xs text-neutral-300">Move pointer to orbit 3D projection &amp; emit bursts</p>
        </div>
      </StarfieldCosmos>
    </div>
  )
}
