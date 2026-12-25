"use client"

import * as React from "react"
import { Plane } from "lucide-react"
import { VelocityWidget, VelocityWidgetBadge, type VelocityWidgetSurface } from "../_core"

export interface FlightBoardingTileProps {
  surface?: VelocityWidgetSurface
  flight?: string
  gate?: string
  seat?: string
  className?: string
}

export function FlightBoardingTile({
  surface = "obsidian",
  flight = "VL 408",
  gate = "B12",
  seat = "14A",
  className,
}: FlightBoardingTileProps) {
  const [progress, setProgress] = React.useState(68)

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs font-bold text-zinc-500">{flight}</span>
        <VelocityWidgetBadge className="border-emerald-500/30 bg-emerald-500/10 text-emerald-500">
          On Time
        </VelocityWidgetBadge>
      </div>

      <button
        type="button"
        onClick={() => setProgress((p) => (p >= 92 ? 25 : p + 12))}
        title="Click to simulate live flight progress"
        className="my-auto flex items-center justify-between gap-3 text-left"
      >
        <div>
          <div className="font-mono text-2xl font-bold">NAG</div>
          <div className="text-[10px] text-zinc-500">Nagpur</div>
        </div>

        <div className="relative flex-1 px-2">
          <div className="h-0.5 w-full border-t border-dashed border-zinc-400/50" />
          <div
            className="absolute top-1/2 -translate-y-1/2 transition-all duration-300"
            style={{ left: `${progress}%` }}
          >
            <Plane className="h-4 w-4 text-emerald-500 fill-current" />
          </div>
        </div>

        <div className="text-right">
          <div className="font-mono text-2xl font-bold">DEL</div>
          <div className="text-[10px] text-zinc-500">New Delhi</div>
        </div>
      </button>

      <div className="flex items-center justify-between border-t border-black/[0.06] dark:border-white/[0.06] pt-2 font-mono text-[10px]">
        <span>Gate <strong>{gate}</strong></span>
        <span>Seat <strong>{seat}</strong></span>
        <span className="text-zinc-500">{progress}% complete</span>
      </div>
    </VelocityWidget>
  )
}
