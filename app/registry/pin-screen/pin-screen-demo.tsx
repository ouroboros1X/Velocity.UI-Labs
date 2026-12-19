"use client"

import * as React from "react"
import { PinScreen } from "@/components/spectrumui/pin-screen"

const words = ["VUI", "LAB", "BIT", "PRO"]

export default function PinScreenDemo() {
  const [word, setWord] = React.useState("VUI")

  return (
    <div className="mx-auto w-full max-w-md space-y-3">
      <div className="flex items-center justify-center gap-1.5">
        {words.map((w) => (
          <button
            key={w}
            type="button"
            onClick={() => setWord(w)}
            className={`rounded-full px-3 py-1 text-xs font-medium transition ${
              word === w
                ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900"
                : "border border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300"
            }`}
          >
            {w}
          </button>
        ))}
      </div>
      <PinScreen text={word} />
    </div>
  )
}
