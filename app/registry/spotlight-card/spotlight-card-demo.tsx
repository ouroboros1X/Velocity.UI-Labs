"use client"

import * as React from "react"
import { SpotlightCard, type SpotlightCardVariant } from "@/components/spectrumui/spotlight-card"

const variants: SpotlightCardVariant[] = ["spotlight", "neon", "glare", "glowing-border"]

export default function SpotlightCardDemo() {
  const [variant, setVariant] = React.useState<SpotlightCardVariant>("spotlight")

  return (
    <div className="mx-auto w-full max-w-md space-y-4">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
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
      <SpotlightCard variant={variant}>
        <h3 className="text-sm font-semibold">Interactive Surface ({variant})</h3>
        <p className="mt-1.5 text-xs opacity-75">
          Move your pointer across the card to illuminate radial highlights, glare tilt or border illumination.
        </p>
      </SpotlightCard>
    </div>
  )
}
