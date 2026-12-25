"use client"

import * as React from "react"
import { Route, Navigation } from "lucide-react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const TRIPS = {
  A: { distance: "48.6 km", speed: "54 km/h", efficiency: "14.2 kWh/100km", duration: "54 min" },
  B: { distance: "312.4 km", speed: "68 km/h", efficiency: "15.8 kWh/100km", duration: "4h 35m" },
}

export interface TripOdometerTileProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function TripOdometerTile({
  surface = "obsidian",
  className,
}: TripOdometerTileProps) {
  const [trip, setTrip] = React.useState<"A" | "B">("A")
  const data = TRIPS[trip]

  return (
    <VelocityWidget
      size="md"
      surface={surface}
      className={cn("p-4 justify-between", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-medium text-neutral-400">
          <Route className="size-3.5 text-sky-400" />
          <span>Trip Computer</span>
        </div>
        <div className="flex items-center gap-1 rounded-full bg-black/[0.05] dark:bg-white/[0.06] p-0.5 text-[11px]">
          {(["A", "B"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTrip(t)}
              className={cn(
                "px-2.5 py-0.5 rounded-full font-medium transition-colors",
                trip === t
                  ? "bg-white text-neutral-900 shadow-xs dark:bg-white/15 dark:text-white"
                  : "text-neutral-500 dark:text-neutral-400"
              )}
            >
              Trip {t}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-baseline justify-between gap-2">
        <span className="text-3xl font-semibold tracking-tight tabular-nums text-neutral-900 dark:text-white">
          {data.distance}
        </span>
        <span className="inline-flex items-center gap-1 text-xs tabular-nums text-neutral-400">
          <Navigation className="size-3 text-sky-400" />
          {data.duration}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 pt-2 border-t border-black/[0.06] dark:border-white/[0.07] tabular-nums">
        <div>
          <div className="text-[10px] uppercase tracking-wider text-neutral-400">
            Avg Speed
          </div>
          <div className="text-xs font-semibold text-neutral-900 dark:text-white">
            {data.speed}
          </div>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-wider text-neutral-400">
            Efficiency
          </div>
          <div className="text-xs font-semibold text-emerald-400">
            {data.efficiency}
          </div>
        </div>
      </div>
    </VelocityWidget>
  )
}
