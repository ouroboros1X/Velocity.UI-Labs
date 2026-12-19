"use client"

import * as React from "react"
import { LumaCards, type LumaCardEffect } from "@/components/spectrumui/luma-cards"

const effects: LumaCardEffect[] = ["parallax", "chroma", "flame", "warp"]

export default function LumaCardsDemo() {
  const [effect, setEffect] = React.useState<LumaCardEffect>("parallax")

  return (
    <div className="w-full space-y-4">
      <div className="flex flex-wrap justify-center gap-1.5">
        {effects.map((e) => (
          <button
            key={e}
            type="button"
            onClick={() => setEffect(e)}
            className={`rounded-full px-3 py-1 text-xs font-medium capitalize transition ${
              effect === e
                ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900"
                : "border border-neutral-200 bg-white text-neutral-600 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300"
            }`}
          >
            {e}
          </button>
        ))}
      </div>
      <LumaCards
        effect={effect}
        title={`Luma Card · ${effect}`}
        subtitle="Hover across the card surface to inspect 3D tilt, parallax layers and chromatic edges."
      />
    </div>
  )
}
