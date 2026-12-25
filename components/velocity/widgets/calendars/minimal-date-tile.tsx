"use client"

import * as React from "react"
import { VelocityWidget, useLiveClock, type VelocityWidgetSurface } from "../_core"

export interface MinimalDateTileProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function MinimalDateTile({ surface = "obsidian", className }: MinimalDateTileProps) {
  const clock = useLiveClock()

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-center gap-1.5 pt-1 text-xs font-semibold tracking-tight">
        <span className="text-rose-500">{clock.weekdayShort}</span>
        <span className="text-zinc-500 dark:text-zinc-400">{clock.monthShort}</span>
      </div>

      <div className="my-auto text-center font-mono text-7xl font-bold leading-none tracking-tighter">
        {clock.dayNumber}
      </div>

      <div className="text-center text-[10px] font-medium text-zinc-500">
        {clock.year} · Today
      </div>
    </VelocityWidget>
  )
}
