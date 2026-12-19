"use client"

import { useState } from "react"
import { InteractiveGrid } from "@/components/spectrumui/interactive-grid"

const VARIANTS = ["grid", "dots", "flicker", "retro"] as const

export default function InteractiveGridDemo() {
  const [variant, setVariant] = useState<(typeof VARIANTS)[number]>("grid")
  return (
    <div className="w-full overflow-hidden rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950">
      <InteractiveGrid height={280} variant={variant}>
        <div className="px-6 text-center">
          <p className="text-xs font-medium uppercase tracking-widest text-neutral-500">Interactive Grid · {variant}</p>
          <h3 className="mt-2 text-xl font-semibold">Architectural background matrix</h3>
        </div>
      </InteractiveGrid>
      <div className="flex flex-wrap gap-2 border-t border-neutral-200 p-3 dark:border-neutral-800">
        {VARIANTS.map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => setVariant(v)}
            aria-pressed={variant === v}
            className={`rounded-md px-2.5 py-1 text-xs capitalize ${
              variant === v ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-950" : "border border-neutral-200 dark:border-neutral-800"
            }`}
          >
            {v}
          </button>
        ))}
      </div>
    </div>
  )
}
