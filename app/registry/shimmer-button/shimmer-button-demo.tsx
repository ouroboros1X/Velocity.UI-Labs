"use client"

import * as React from "react"
import { ShimmerButton, type ShimmerButtonVariant } from "@/components/spectrumui/shimmer-button"

const variants: ShimmerButtonVariant[] = ["shimmer", "shiny", "pulse", "ripple"]

export default function ShimmerButtonDemo() {
  const [variant, setVariant] = React.useState<ShimmerButtonVariant>("shimmer")

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex flex-wrap gap-1.5">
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
      <ShimmerButton variant={variant}>Deploy Component</ShimmerButton>
    </div>
  )
}
