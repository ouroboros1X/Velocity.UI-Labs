"use client"

import * as React from "react"
import { Zap } from "lucide-react"
import {
  VelocityWidget,
  VelocityWidgetBadge,
  type VelocityWidgetSurface,
} from "../_core"
import { cn } from "@/lib/utils"

const MODES = {
  Monthly: { cost: "$42.80", kwh: "214 kWh", homePct: 74, superPct: 26 },
  Session: { cost: "$6.45", kwh: "38 kWh", homePct: 0, superPct: 100 },
}

export interface ChargingCostSummaryProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ChargingCostSummary({
  surface = "obsidian",
  className,
}: ChargingCostSummaryProps) {
  const [view, setView] = React.useState<"Monthly" | "Session">("Monthly")
  const data = MODES[view]

  return (
    <VelocityWidget
      size="sm"
      surface={surface}
      className={cn("p-3.5 justify-between", className)}
    >
      <div className="flex items-center justify-between gap-1">
        <div className="flex items-center gap-1.5">
          <Zap className="size-3.5 text-emerald-400" />
          <span className="text-[11px] font-medium text-neutral-400">
            Charge Cost
          </span>
        </div>
        <button
          type="button"
          onClick={() => setView((v) => (v === "Monthly" ? "Session" : "Monthly"))}
          className="rounded-md bg-black/[0.06] dark:bg-white/10 px-1.5 py-0.5 text-[10px] font-medium text-neutral-700 dark:text-neutral-200"
        >
          {view}
        </button>
      </div>

      <div className="my-auto tabular-nums">
        <div className="text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white">
          {data.cost}
        </div>
        <div className="mt-0.5 text-[11px] text-neutral-400">
          {data.kwh} delivered
        </div>
      </div>

      <div className="space-y-1.5">
        <div className="flex h-2 w-full overflow-hidden rounded-full bg-black/[0.06] dark:bg-white/10">
          <div
            className="bg-emerald-400 transition-all"
            style={{ width: `${data.homePct}%` }}
          />
          <div
            className="bg-sky-400 transition-all"
            style={{ width: `${data.superPct}%` }}
          />
        </div>
        <div className="flex items-center justify-between text-[10px] tabular-nums text-neutral-400">
          <span>Home {data.homePct}%</span>
          <VelocityWidgetBadge className="text-sky-400 border-sky-500/25 bg-sky-500/10">DC {data.superPct}%</VelocityWidgetBadge>
        </div>
      </div>
    </VelocityWidget>
  )
}
