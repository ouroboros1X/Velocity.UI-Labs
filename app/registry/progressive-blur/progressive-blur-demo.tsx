"use client"

import { ProgressiveBlur } from "@/components/spectrumui/progressive-blur"

export default function ProgressiveBlurDemo() {
  return (
    <div className="mx-auto w-full max-w-md p-4">
      <div className="relative h-56 overflow-y-auto rounded-2xl border border-neutral-200 bg-gradient-to-br from-sky-500/20 via-violet-500/20 to-amber-500/20 p-5 dark:border-neutral-800">
        <div className="space-y-3 text-xs leading-relaxed text-neutral-800 dark:text-neutral-200">
          {Array.from({ length: 8 }, (_, i) => (
            <p key={i}>
              Layer {i + 1}: Multi-step directional backdrop blur gradually softens content approaching the bottom edge without a hard cutoff line.
            </p>
          ))}
        </div>
        <ProgressiveBlur position="bottom" height="42%" maxBlur={12} />
      </div>
    </div>
  )
}
