"use client"

import * as React from "react"
import { AsciiArt } from "@/components/spectrumui/ascii-art"

const presets = ["velocity", "wave", "diamond"] as const

export default function AsciiArtDemo() {
  const [preset, setPreset] = React.useState<(typeof presets)[number]>("velocity")

  return (
    <div className="w-full space-y-3">
      <div className="flex justify-center gap-1.5">
        {presets.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setPreset(p)}
            className={`rounded-full px-3 py-1 text-xs font-medium capitalize transition ${
              preset === p
                ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900"
                : "border border-neutral-200 bg-white text-neutral-600 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300"
            }`}
          >
            {p}
          </button>
        ))}
      </div>
      <AsciiArt preset={preset} />
    </div>
  )
}
