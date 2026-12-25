"use client"

import * as React from "react"
import { Coffee, Plus, RotateCcw } from "lucide-react"
import {
  VelocityWidget,
  VelocityWidgetAction,
  type VelocityWidgetSurface,
} from "../_core"
import { cn } from "@/lib/utils"

export interface CaffeineIntakeTrackerProps {
  surface?: VelocityWidgetSurface
  className?: string
  initialMg?: number
  limitMg?: number
}

export function CaffeineIntakeTracker({
  surface = "obsidian",
  className,
  initialMg = 180,
  limitMg = 400,
}: CaffeineIntakeTrackerProps) {
  const [mg, setMg] = React.useState(initialMg)
  const pct = Math.min(100, Math.round((mg / limitMg) * 100))
  const cups = Math.round((mg / 90) * 10) / 10

  return (
    <VelocityWidget
      size="sm"
      surface={surface}
      className={cn("p-3.5 justify-between", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Coffee className="size-3.5 text-amber-400" />
          <span className="text-[11px] font-medium text-neutral-400">
            Caffeine
          </span>
        </div>
        <div className="flex items-center gap-1">
          <VelocityWidgetAction
            aria-label="Reset caffeine"
            className="size-6"
            onClick={() => setMg(0)}
          >
            <RotateCcw className="size-3" />
          </VelocityWidgetAction>
          <VelocityWidgetAction
            aria-label="Add espresso shot"
            className="size-6"
            onClick={() => setMg((m) => Math.min(limitMg + 100, m + 90))}
          >
            <Plus className="size-3" />
          </VelocityWidgetAction>
        </div>
      </div>

      <div className="my-auto tabular-nums">
        <div className="flex items-baseline gap-1.5">
          <span className="text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white">
            {mg}
          </span>
          <span className="text-xs text-neutral-400">mg</span>
        </div>
        <div className="text-[11px] text-neutral-400">
          {cups} cups · limit {limitMg} mg
        </div>
      </div>

      <div className="space-y-1.5">
        <div className="h-2 w-full overflow-hidden rounded-full bg-black/[0.06] dark:bg-white/10">
          <div
            className={cn(
              "h-full rounded-full transition-all duration-300",
              mg > limitMg ? "bg-rose-400" : "bg-amber-400"
            )}
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="flex items-center justify-between text-[10px] tabular-nums text-neutral-400">
          <span>+90mg / espresso</span>
          <span className={mg > limitMg ? "text-rose-400 font-medium" : "text-emerald-400"}>
            {mg > limitMg ? "Over Limit" : `${limitMg - mg}mg left`}
          </span>
        </div>
      </div>
    </VelocityWidget>
  )
}
