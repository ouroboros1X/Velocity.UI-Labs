"use client"

import * as React from "react"
import { VelocityWidget, VelocityWidgetBadge, useLiveClock, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

export interface YearProgressGridProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function YearProgressGrid({ surface = "obsidian", className }: YearProgressGridProps) {
  const clock = useLiveClock()
  const [unit, setUnit] = React.useState<"pct" | "days">("pct")

  const totalMonths = 12
  const dayOfYear = React.useMemo(() => {
    const start = new Date(clock.date.getFullYear(), 0, 0)
    return Math.max(1, Math.floor((clock.date.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)))
  }, [clock.date])

  const pct = Math.min(100, Math.round((dayOfYear / 365) * 100))
  const totalDots = 60
  const filledDots = Math.round((pct / 100) * totalDots)

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-bold">{clock.year} Progress</span>
          <div className="text-[10px] text-zinc-500">{365 - dayOfYear} days remaining · {totalMonths} months</div>
        </div>
        <button type="button" onClick={() => setUnit((u) => (u === "pct" ? "days" : "pct"))}>
          <VelocityWidgetBadge className="text-emerald-500 font-mono">
            {unit === "pct" ? `${pct}% elapsed` : `Day ${dayOfYear}/365`}
          </VelocityWidgetBadge>
        </button>
      </div>

      <div className="my-auto grid grid-cols-15 gap-1.5 py-1">
        {Array.from({ length: totalDots }, (_, i) => (
          <span
            key={i}
            className={cn(
              "h-2 w-2 rounded-full transition",
              i < filledDots
                ? "bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.45)]"
                : i === filledDots
                  ? "bg-amber-400 animate-pulse"
                  : "bg-zinc-200 dark:bg-white/[0.08]",
            )}
          />
        ))}
      </div>

      <div className="flex items-center justify-between text-[10px] text-zinc-500">
        <span>Jan 1</span>
        <span>Dec 31</span>
      </div>
    </VelocityWidget>
  )
}
