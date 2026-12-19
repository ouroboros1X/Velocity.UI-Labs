"use client"

import { useRef } from "react"
import { ScrollProgress } from "@/components/spectrumui/scroll-progress"

export default function ScrollProgressDemo() {
  const boxRef = useRef<HTMLDivElement>(null)
  return (
    <div className="mx-auto w-full max-w-md space-y-3 rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-950">
      <div className="flex items-center justify-between gap-3">
        <ScrollProgress targetRef={boxRef} showPercent className="flex-1" />
        <ScrollProgress targetRef={boxRef} variant="ring" />
      </div>
      <div ref={boxRef} className="h-44 space-y-3 overflow-y-auto rounded-lg border border-neutral-200 p-3 text-xs leading-relaxed text-neutral-600 dark:border-neutral-800 dark:text-neutral-400">
        {Array.from({ length: 8 }, (_, i) => (
          <p key={i}>
            Section {i + 1}: Scroll inside this container to update both the linear progress beam and the circular reading ring in real time.
          </p>
        ))}
      </div>
    </div>
  )
}
