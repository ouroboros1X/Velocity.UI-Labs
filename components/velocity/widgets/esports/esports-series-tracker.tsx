"use client"

import * as React from "react"
import { Trophy } from "lucide-react"
import { VelocityWidget, VelocityWidgetBadge, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

export interface EsportsSeriesTrackerProps {
  surface?: VelocityWidgetSurface
  tournament?: string
  className?: string
}

export function EsportsSeriesTracker({
  surface = "obsidian",
  tournament = "Velocity Masters Final",
  className,
}: EsportsSeriesTrackerProps) {
  const [velWins, setVelWins] = React.useState(2)
  const [arcWins, setArcWins] = React.useState(1)

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold">
          <Trophy className="h-3.5 w-3.5 text-amber-400" />
          {tournament}
        </span>
        <VelocityWidgetBadge className="border-emerald-500/30 bg-emerald-500/10 text-emerald-500">
          Best of 5 · Live
        </VelocityWidgetBadge>
      </div>

      <div className="my-auto space-y-2.5 pt-1">
        <div className="flex items-center justify-between">
          <span className="font-mono text-sm font-bold">VEL</span>
          <div className="flex gap-1.5">
            {[1, 2, 3].map((dot) => (
              <button
                key={dot}
                type="button"
                aria-label={`VEL series point ${dot}`}
                onClick={() => setVelWins(dot)}
                className={cn(
                  "h-3 w-8 rounded-full transition",
                  dot <= velWins ? "bg-emerald-500" : "bg-zinc-200 dark:bg-white/10",
                )}
              />
            ))}
          </div>
          <span className="font-mono text-sm font-bold">{velWins}</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="font-mono text-sm font-bold">NXT</span>
          <div className="flex gap-1.5">
            {[1, 2, 3].map((dot) => (
              <button
                key={dot}
                type="button"
                aria-label={`NXT series point ${dot}`}
                onClick={() => setArcWins(dot)}
                className={cn(
                  "h-3 w-8 rounded-full transition",
                  dot <= arcWins ? "bg-sky-500" : "bg-zinc-200 dark:bg-white/10",
                )}
              />
            ))}
          </div>
          <span className="font-mono text-sm font-bold">{arcWins}</span>
        </div>
      </div>

      <div className="flex items-center justify-between text-[10px] text-zinc-500">
        <span>Click series bars to update tally</span>
        <span className="font-mono">First to 3</span>
      </div>
    </VelocityWidget>
  )
}
