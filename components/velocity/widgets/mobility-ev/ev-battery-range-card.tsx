"use client"

import * as React from "react"
import { BatteryCharging, Zap } from "lucide-react"
import {
  VelocityWidget,
  VelocityWidgetBadge,
  type VelocityWidgetSurface,
} from "../_core"
import { cn } from "@/lib/utils"

export interface EvBatteryRangeCardProps {
  surface?: VelocityWidgetSurface
  className?: string
  chargePercent?: number
  maxRangeKm?: number
}

export function EvBatteryRangeCard({
  surface = "obsidian",
  className,
  chargePercent = 84,
  maxRangeKm = 490,
}: EvBatteryRangeCardProps) {
  const [limit, setLimit] = React.useState(90)
  const estRange = Math.round((chargePercent / 100) * maxRangeKm)

  return (
    <VelocityWidget
      size="md"
      surface={surface}
      className={cn("p-4 justify-between", className)}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-neutral-400">
            <BatteryCharging className="size-3.5 text-emerald-400" />
            <span>Velocity GT · Fast Charging</span>
          </div>
          <div className="mt-1 flex items-baseline gap-2.5 tabular-nums">
            <span className="text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white">
              {chargePercent}%
            </span>
            <span className="text-xs font-medium text-neutral-400">
              {estRange} km range
            </span>
          </div>
        </div>
        <VelocityWidgetBadge className="text-emerald-400 border-emerald-500/25 bg-emerald-500/10">
          <Zap className="size-3" />
          18m left
        </VelocityWidgetBadge>
      </div>

      <div className="space-y-2.5">
        <div className="relative h-3 w-full overflow-hidden rounded-full bg-black/[0.08] dark:bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-300 transition-all"
            style={{ width: `${chargePercent}%` }}
          />
          <div
            className="absolute top-0 bottom-0 w-0.5 bg-white/80 dark:bg-white"
            style={{ left: `${limit}%` }}
            title={`Charge limit ${limit}%`}
          />
        </div>

        <div className="flex items-center justify-between gap-3 text-[11px] tabular-nums">
          <span className="text-neutral-400">
            Charge Limit:{" "}
            <strong className="text-neutral-900 dark:text-white">{limit}%</strong>
          </span>
          <input
            type="range"
            min={60}
            max={100}
            step={5}
            value={limit}
            onChange={(e) => setLimit(Number(e.target.value))}
            aria-label="Battery charge limit"
            className="w-32 accent-emerald-500 cursor-pointer"
          />
        </div>
      </div>
    </VelocityWidget>
  )
}
