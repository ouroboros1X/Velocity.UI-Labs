"use client"

import * as React from "react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const STAGES = [
  { stage: "Visited", count: 14800, pct: 100, drop: "Base" },
  { stage: "Signed Up", count: 5180, pct: 35, drop: "-65%" },
  { stage: "Activated", count: 2960, pct: 20, drop: "-43%" },
  { stage: "Upgraded", count: 1184, pct: 8, drop: "-60%" },
]

export interface ConversionFunnelWidgetProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ConversionFunnelWidget({ surface = "obsidian", className }: ConversionFunnelWidgetProps) {
  const [hovered, setHovered] = React.useState(0)
  const active = STAGES[hovered]

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold">Conversion Funnel</span>
        <span className="font-mono text-[10px] text-emerald-500">
          {active.stage}: {active.count.toLocaleString()} ({active.drop})
        </span>
      </div>

      <div className="my-auto space-y-2 pt-1">
        {STAGES.map((row, idx) => (
          <button
            key={row.stage}
            type="button"
            onMouseEnter={() => setHovered(idx)}
            onClick={() => setHovered(idx)}
            className="flex w-full items-center gap-2.5 text-left"
          >
            <span className="w-20 shrink-0 text-[11px] font-medium text-zinc-500">{row.stage}</span>
            <div className="h-3.5 flex-1 overflow-hidden rounded-full bg-zinc-200 dark:bg-white/[0.08]">
              <div
                className={cn(
                  "h-full rounded-full transition-all duration-300",
                  hovered === idx ? "bg-emerald-400" : "bg-emerald-500/75",
                )}
                style={{ width: `${row.pct}%` }}
              />
            </div>
            <span className="w-12 shrink-0 text-right font-mono text-[11px] font-semibold">{row.pct}%</span>
          </button>
        ))}
      </div>
    </VelocityWidget>
  )
}
