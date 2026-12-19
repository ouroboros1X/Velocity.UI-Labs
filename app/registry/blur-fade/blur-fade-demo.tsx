"use client"

import * as React from "react"
import { BlurFade } from "@/components/spectrumui/blur-fade"

export default function BlurFadeDemo() {
  const [tick, setTick] = React.useState(0)

  return (
    <div className="mx-auto w-full max-w-md space-y-3 text-center">
      <button
        type="button"
        onClick={() => setTick((t) => t + 1)}
        className="rounded-full border border-neutral-200 px-3 py-1 text-xs font-medium hover:bg-neutral-100 dark:border-neutral-800 dark:hover:bg-neutral-900"
      >
        Replay Entrance
      </button>
      <div key={tick} className="space-y-2 text-left">
        <BlurFade delayMs={60} inViewOnly={false}>
          <div className="rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-950">
            <p className="text-sm font-semibold">Staggered Entrance Header</p>
          </div>
        </BlurFade>
        <BlurFade delayMs={200} inViewOnly={false}>
          <div className="rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-950">
            <p className="text-xs text-neutral-500">Blur fades cleanly to crisp focus with reduced-motion fallback.</p>
          </div>
        </BlurFade>
      </div>
    </div>
  )
}
