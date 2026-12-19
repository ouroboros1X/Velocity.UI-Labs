"use client"

import * as React from "react"
import { NeuralWeb, type NeuralWebMode } from "@/components/spectrumui/neural-web"

const modes: NeuralWebMode[] = ["filaments", "flash", "ribbons", "tides", "funnel", "horizon"]

export default function NeuralWebDemo() {
  const [mode, setMode] = React.useState<NeuralWebMode>("filaments")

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
      <NeuralWeb mode={mode} className="h-80 w-full rounded-2xl border border-neutral-800">
        <div className="rounded-xl border border-white/10 bg-black/50 px-5 py-3 text-center backdrop-blur-md">
          <p className="text-xs font-semibold uppercase tracking-widest text-sky-300">Neural Web · {mode}</p>
          <p className="mt-1 text-xs text-neutral-300">Move pointer or click to excite filaments</p>
        </div>
      </NeuralWeb>
    </div>
  )
}
