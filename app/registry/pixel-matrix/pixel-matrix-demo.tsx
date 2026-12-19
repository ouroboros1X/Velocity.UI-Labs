"use client"

import * as React from "react"
import { PixelMatrix, type PixelMatrixMode } from "@/components/spectrumui/pixel-matrix"

const modes: PixelMatrixMode[] = [
  "circuit",
  "halftone-vortex",
  "hex-vault",
  "dither-wave",
  "voxel-arc",
  "mosaic",
  "glue-dots",
]

export default function PixelMatrixDemo() {
  const [mode, setMode] = React.useState<PixelMatrixMode>("circuit")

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
      <PixelMatrix mode={mode} className="h-80 w-full rounded-2xl border border-neutral-800">
        <div className="rounded-xl border border-white/10 bg-black/55 px-5 py-3 text-center backdrop-blur-md">
          <p className="text-xs font-semibold uppercase tracking-widest text-sky-300">Pixel Matrix · {mode}</p>
          <p className="mt-1 text-xs text-neutral-300">Hover over the surface to track ripples &amp; cells</p>
        </div>
      </PixelMatrix>
    </div>
  )
}
