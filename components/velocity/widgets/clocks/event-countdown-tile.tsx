"use client"

import * as React from "react"
import { RotateCcw } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, useCountdown, type VelocityWidgetSurface } from "../_core"

export interface EventCountdownTileProps {
  surface?: VelocityWidgetSurface
  eventName?: string
  targetDateLabel?: string
  initialDays?: number
  className?: string
}

export function EventCountdownTile({
  surface = "obsidian",
  eventName = "Velocity v2.0 Launch",
  targetDateLabel = "Jan 08, 2027 · 09:00 UTC",
  initialDays = 14,
  className,
}: EventCountdownTileProps) {
  const timer = useCountdown(8 * 3600 + 24 * 60 + 50)
  const [days, setDays] = React.useState(initialDays)

  React.useEffect(() => {
    timer.start()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const hrs = Math.floor(timer.remaining / 3600)
  const mins = Math.floor((timer.remaining % 3600) / 60)

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-500">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          Milestone
        </span>
        <VelocityWidgetAction
          aria-label="Reset milestone countdown"
          onClick={() => {
            setDays((d) => (d === initialDays ? initialDays + 4 : initialDays))
            timer.reset()
            timer.start()
          }}
          className="h-6 w-6"
        >
          <RotateCcw className="h-3 w-3" />
        </VelocityWidgetAction>
      </div>

      <div className="my-auto">
        <div className="truncate text-xs font-bold">{eventName}</div>
        <div className="mt-2 flex items-center gap-1 font-mono text-2xl font-bold tracking-tight">
          <span>{String(days).padStart(2, "0")}</span>
          <span className="text-zinc-400">:</span>
          <span>{String(hrs).padStart(2, "0")}</span>
          <span className="text-zinc-400">:</span>
          <span>{String(mins).padStart(2, "0")}</span>
        </div>
        <div className="mt-0.5 flex gap-5 font-mono text-[9px] uppercase tracking-wider text-zinc-500">
          <span>DD</span>
          <span>HH</span>
          <span>MM</span>
        </div>
      </div>

      <div className="truncate border-t border-black/[0.06] dark:border-white/[0.06] pt-2 text-[10px] text-zinc-500">
        {targetDateLabel}
      </div>
    </VelocityWidget>
  )
}
