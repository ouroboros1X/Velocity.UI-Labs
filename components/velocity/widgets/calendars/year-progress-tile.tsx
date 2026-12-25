"use client"

import * as React from "react"
import { VelocityWidget, useLiveClock, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

export interface YearProgressTileProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function YearProgressTile({ surface = "obsidian", className }: YearProgressTileProps) {
  const clock = useLiveClock()
  const [showLeft, setShowLeft] = React.useState(false)

  const dayOfYear = React.useMemo(() => {
    const start = new Date(clock.date.getFullYear(), 0, 0)
    return Math.max(1, Math.floor((clock.date.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)))
  }, [clock.date])

  const pct = ((dayOfYear / 365) * 100).toFixed(1)
  const left = 365 - dayOfYear
  const filledMonths = Math.max(1, Math.round((dayOfYear / 365) * 12))

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between text-[10px]">
        <span className="font-semibold">{clock.year} Year</span>
        <button
          type="button"
          onClick={() => setShowLeft((v) => !v)}
          className="font-mono font-semibold text-emerald-500"
        >
          {showLeft ? `${left}d left` : `${pct}%`}
        </button>
      </div>

      <div className="my-auto grid grid-cols-6 gap-2 py-2">
        {Array.from({ length: 12 }, (_, m) => (
          <div key={m} className="flex flex-col items-center gap-1">
            <span
              className={cn(
                "h-3 w-3 rounded-full transition",
                m < filledMonths
                  ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.45)]"
                  : m === filledMonths
                    ? "bg-amber-400 animate-pulse"
                    : "bg-zinc-200 dark:bg-white/[0.08]",
              )}
            />
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500">
        <span>{pct}% elapsed</span>
        <span>{left} days left</span>
      </div>
    </VelocityWidget>
  )
}
