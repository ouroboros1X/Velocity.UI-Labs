"use client"

import { useRef } from "react"
import { AnimatedBeam } from "@/components/spectrumui/animated-beam"

export default function AnimatedBeamDemo() {
  const containerRef = useRef<HTMLDivElement>(null)
  const sourceRef = useRef<HTMLDivElement>(null)
  const hubRef = useRef<HTMLDivElement>(null)
  const targetRef = useRef<HTMLDivElement>(null)

  return (
    <div
      ref={containerRef}
      className="relative mx-auto flex h-56 w-full max-w-lg items-center justify-between rounded-xl border border-neutral-200 bg-white px-8 dark:border-neutral-800 dark:bg-neutral-950"
    >
      <div
        ref={sourceRef}
        className="relative z-10 flex size-12 items-center justify-center rounded-xl border border-neutral-200 bg-neutral-50 text-xs font-semibold shadow-xs dark:border-neutral-800 dark:bg-neutral-900"
      >
        UI
      </div>
      <div
        ref={hubRef}
        className="relative z-10 flex size-14 items-center justify-center rounded-full border border-neutral-300 bg-neutral-900 text-xs font-semibold text-white shadow-sm dark:border-neutral-700 dark:bg-white dark:text-neutral-950"
      >
        MCP
      </div>
      <div
        ref={targetRef}
        className="relative z-10 flex size-12 items-center justify-center rounded-xl border border-neutral-200 bg-neutral-50 text-xs font-semibold shadow-xs dark:border-neutral-800 dark:bg-neutral-900"
      >
        CLI
      </div>

      <AnimatedBeam containerRef={containerRef} fromRef={sourceRef} toRef={hubRef} curvature={36} />
      <AnimatedBeam containerRef={containerRef} fromRef={hubRef} toRef={targetRef} curvature={-36} reverse />
    </div>
  )
}
