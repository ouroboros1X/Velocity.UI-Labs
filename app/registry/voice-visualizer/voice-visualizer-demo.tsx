"use client"

import { useState } from "react"
import { VoiceVisualizer } from "@/components/spectrumui/voice-visualizer"

const STATES = ["idle", "listening", "thinking", "speaking"] as const

export default function VoiceVisualizerDemo() {
  const [state, setState] = useState<(typeof STATES)[number]>("listening")
  const [mode, setMode] = useState<"bars" | "orb">("bars")

  return (
    <div className="flex flex-col items-center gap-4 p-6">
      <VoiceVisualizer mode={mode} state={state} />
      <div className="flex flex-wrap justify-center gap-1.5">
        {STATES.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setState(s)}
            aria-pressed={state === s}
            className={`rounded-md px-2.5 py-1 text-xs capitalize ${
              state === s ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-950" : "border border-neutral-200 dark:border-neutral-800"
            }`}
          >
            {s}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setMode((m) => (m === "bars" ? "orb" : "bars"))}
          className="rounded-md border border-neutral-200 px-2.5 py-1 text-xs dark:border-neutral-800"
        >
          Mode: {mode}
        </button>
      </div>
    </div>
  )
}
