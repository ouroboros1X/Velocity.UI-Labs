"use client"

import { useRef, useState } from "react"
import { GuidedTour, type TourStep } from "@/components/spectrumui/guided-tour"

const STEPS: readonly TourStep[] = [
  {
    id: "step-search",
    targetId: "tour-target-filter",
    title: "Quick filter",
    description: "Filter components across categories or jump directly via keyboard.",
    placement: "bottom",
  },
  {
    id: "step-export",
    targetId: "tour-target-publish",
    title: "Registry export",
    description: "Publish typed entries directly to your package and MCP discovery index.",
    placement: "bottom",
  },
]

export default function GuidedTourDemo() {
  const boxRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)

  return (
    <div
      ref={boxRef}
      className="relative mx-auto flex min-h-64 w-full max-w-xl flex-col justify-between overflow-hidden rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          id="tour-target-filter"
          className="rounded-lg border border-neutral-200 px-3 py-1.5 text-xs text-neutral-700 dark:border-neutral-800 dark:text-neutral-300"
        >
          Filter components...
        </div>
        <button
          id="tour-target-publish"
          type="button"
          onClick={() => setOpen(true)}
          className="rounded-lg bg-neutral-900 px-3 py-1.5 text-xs font-medium text-white dark:bg-white dark:text-neutral-950"
        >
          Start guided tour
        </button>
      </div>
      <p className="text-xs text-neutral-500">Click Start guided tour to preview the anchored spotlight steps.</p>
      <GuidedTour steps={STEPS} open={open} containerRef={boxRef} onClose={() => setOpen(false)} />
    </div>
  )
}
