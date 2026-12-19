"use client"

import * as React from "react"
import { HighlighterText, type HighlighterVariant } from "@/components/spectrumui/highlighter-text"

const variants: HighlighterVariant[] = ["underline", "marker", "box", "shimmer"]

export default function HighlighterTextDemo() {
  const [variant, setVariant] = React.useState<HighlighterVariant>("underline")

  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <div className="flex gap-1.5">
        {variants.map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => setVariant(v)}
            className={`rounded-full px-3 py-1 text-xs font-medium capitalize transition ${
              variant === v
                ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900"
                : "border border-neutral-200 bg-white text-neutral-600 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300"
            }`}
          >
            {v}
          </button>
        ))}
      </div>
      <p className="text-lg font-medium text-neutral-900 dark:text-neutral-100">
        Build interfaces with <HighlighterText variant={variant}>Velocity UI</HighlighterText>
      </p>
    </div>
  )
}
