"use client"

import * as React from "react"
import { GripVertical } from "lucide-react"

export interface CompareSliderProps extends React.HTMLAttributes<HTMLDivElement> {
  before: React.ReactNode
  after: React.ReactNode
  initialPercent?: number
  slideMode?: "drag" | "hover"
}

/** Interactive before/after comparison slider supporting pointer drag, hover scrub and keyboard Left/Right stepping. */
export function CompareSlider({
  before,
  after,
  initialPercent = 50,
  slideMode = "drag",
  className,
  ...props
}: CompareSliderProps) {
  const [pct, setPct] = React.useState(initialPercent)
  const dragging = React.useRef(false)

  const updateFromClientX = (el: HTMLDivElement, clientX: number) => {
    const r = el.getBoundingClientRect()
    const next = ((clientX - r.left) / Math.max(1, r.width)) * 100
    setPct(Math.max(4, Math.min(96, Math.round(next))))
  }

  return (
    <div
      role="slider"
      tabIndex={0}
      aria-label="Before and after comparison"
      aria-valuemin={4}
      aria-valuemax={96}
      aria-valuenow={pct}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") setPct((p) => Math.max(4, p - 4))
        if (e.key === "ArrowRight") setPct((p) => Math.min(96, p + 4))
      }}
      onPointerDown={(e) => {
        if (slideMode !== "drag") return
        dragging.current = true
        updateFromClientX(e.currentTarget, e.clientX)
      }}
      onPointerMove={(e) => {
        if (slideMode === "hover" || dragging.current) {
          updateFromClientX(e.currentTarget, e.clientX)
        }
      }}
      onPointerUp={() => {
        dragging.current = false
      }}
      onPointerLeave={() => {
        dragging.current = false
      }}
      className={[
        "relative h-60 w-full select-none overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800 cursor-ew-resize",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div className="absolute inset-0">{after}</div>
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - pct}% 0 0)` }}
      >
        {before}
      </div>

      {/* Divider handle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-white shadow"
        style={{ left: `${pct}%` }}
      >
        <div className="absolute top-1/2 left-1/2 flex size-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-800 shadow-md">
          <GripVertical className="size-3.5" />
        </div>
      </div>
    </div>
  )
}
