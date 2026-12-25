"use client"

import * as React from "react"
import { Rocket, RotateCcw } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, useCountdown, type VelocityWidgetSurface } from "../_core"

export interface EventCountdownTileProps {
  surface?: VelocityWidgetSurface
  eventName?: string
  initialDays?: number
  className?: string
}

export function EventCountdownTile({
  surface = "obsidian",
  eventName = "Velocity v5.0",
  initialDays = 12,
  className,
}: EventCountdownTileProps) {
  const timer = useCountdown(14 * 3600 + 28 * 60 + 42)
  const [days, setDays] = React.useState(initialDays)

  React.useEffect(() => {
    timer.start()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const hrs = Math.floor(timer.remaining / 3600)
  const mins = Math.floor((timer.remaining % 3600) / 60)
  const secs = timer.remaining % 60

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-500">
          <Rocket className="h-3.5 w-3.5" />
          Launch
        </span>
        <VelocityWidgetAction
          aria-label="Reset countdown"
          onClick={() => {
            setDays((d) => (d === initialDays ? initialDays + 5 : initialDays))
            timer.reset()
            timer.start()
          }}
          className="h-6 w-6"
        >
          <RotateCcw className="h-3 w-3" />
        </VelocityWidgetAction>
      </div>

      <div className="my-auto">
        <div className="text-xs font-semibold truncate">{eventName}</div>
        <div className="mt-1 flex items-baseline gap-1 font-mono">
          <span className="text-3xl font-bold tracking-tight">{days}</span>
          <span className="text-xs text-zinc-500">days</span>
        </div>
        <div className="mt-1 font-mono text-xs text-zinc-500">
          {String(hrs).padStart(2, "0")}h : {String(mins).padStart(2, "0")}m : {String(secs).padStart(2, "0")}s
        </div>
      </div>

      <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-white/[0.08]">
        <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-emerald-500 to-sky-500" />
      </div>
    </VelocityWidget>
  )
}
