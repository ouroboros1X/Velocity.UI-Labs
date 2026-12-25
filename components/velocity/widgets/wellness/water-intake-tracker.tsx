"use client"

import * as React from "react"
import { Droplets, Minus, Plus } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, type VelocityWidgetSurface } from "../_core"

export interface WaterIntakeTrackerProps {
  surface?: VelocityWidgetSurface
  goalGlasses?: number
  className?: string
}

export function WaterIntakeTracker({ surface = "obsidian", goalGlasses = 8, className }: WaterIntakeTrackerProps) {
  const [glasses, setGlasses] = React.useState(6)
  const pct = Math.min(100, Math.round((glasses / goalGlasses) * 100))

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between text-[10px]">
        <span className="inline-flex items-center gap-1 font-semibold text-sky-500">
          <Droplets className="h-3.5 w-3.5" />
          Hydration
        </span>
        <span className="font-mono text-zinc-500">{pct}%</span>
      </div>

      <div className="relative my-auto flex h-24 items-end overflow-hidden rounded-2xl border border-black/[0.07] dark:border-white/[0.08] bg-zinc-100/70 dark:bg-white/[0.03] p-3">
        <div
          className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-sky-500/50 to-sky-400/20 transition-all duration-300"
          style={{ height: `${pct}%` }}
        />
        <div className="relative z-10 w-full text-center">
          <div className="font-mono text-2xl font-bold">{glasses} / {goalGlasses}</div>
          <div className="text-[10px] text-zinc-500">glasses ({glasses * 250}ml)</div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <VelocityWidgetAction aria-label="Remove glass" onClick={() => setGlasses((g) => Math.max(0, g - 1))} className="h-7 w-7">
          <Minus className="h-3.5 w-3.5" />
        </VelocityWidgetAction>
        <span className="text-[10px] text-zinc-500">250ml</span>
        <VelocityWidgetAction
          aria-label="Add glass"
          onClick={() => setGlasses((g) => Math.min(12, g + 1))}
          className="h-7 w-7 bg-sky-500 text-zinc-950 hover:bg-sky-400 dark:bg-sky-500 dark:text-zinc-950"
        >
          <Plus className="h-3.5 w-3.5" />
        </VelocityWidgetAction>
      </div>
    </VelocityWidget>
  )
}
