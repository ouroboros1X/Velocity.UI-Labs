"use client"

import * as React from "react"
import { TextEffects, type TextEffectsVariant } from "@/components/spectrumui/text-effects"

const variants: TextEffectsVariant[] = ["aurora", "hyper", "rotate", "sparkles", "circular", "shadow"]

export default function TextEffectsDemo() {
  const [variant, setVariant] = React.useState<TextEffectsVariant>("aurora")

  return (
    <div className="flex w-full flex-col items-center gap-6">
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
      <div className="grid min-h-36 place-items-center">
        <TextEffects text={variant === "rotate" ? "Build" : "VELOCITY LABS"} variant={variant} />
      </div>
    </div>
  )
}
