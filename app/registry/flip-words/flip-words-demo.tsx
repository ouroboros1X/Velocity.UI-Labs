"use client"

import * as React from "react"
import { WordFlipper, type WordFlipperMode } from "@/components/spectrumui/flip-words"

const modes: WordFlipperMode[] = ["flip", "typewriter", "generate"]

export default function WordFlipperDemo() {
  const [mode, setMode] = React.useState<WordFlipperMode>("flip")

  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <div className="flex gap-1.5">
        {modes.map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`rounded-full px-3 py-1 text-xs font-medium capitalize transition ${
              mode === m
                ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900"
                : "border border-neutral-200 bg-white text-neutral-600 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300"
            }`}
          >
            {m}
          </button>
        ))}
      </div>
      <p className="text-lg font-medium text-neutral-900 dark:text-neutral-100">
        Build interfaces <WordFlipper mode={mode} words={["faster", "cleaner", "accessible"]} />
      </p>
    </div>
  )
}
