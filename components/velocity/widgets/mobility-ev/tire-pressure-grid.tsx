"use client"

import * as React from "react"
import { Gauge } from "lucide-react"
import {
  VelocityWidget,
  VelocityWidgetBadge,
  type VelocityWidgetSurface,
} from "../_core"
import { cn } from "@/lib/utils"

export interface TirePressureGridProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function TirePressureGrid({
  surface = "obsidian",
  className,
}: TirePressureGridProps) {
  const [unit, setUnit] = React.useState<"PSI" | "BAR">("PSI")

  const tires = [
    { pos: "FL", psi: 36 },
    { pos: "FR", psi: 36 },
    { pos: "RL", psi: 31 },
    { pos: "RR", psi: 36 },
  ]

  const formatVal = (psi: number) =>
    unit === "PSI" ? `${psi}` : (psi * 0.06895).toFixed(1)

  const lowCount = tires.filter((t) => t.psi < 33).length

  return (
    <VelocityWidget
      size="sm"
      surface={surface}
      className={cn("p-3.5 justify-between", className)}
    >
      <div className="flex items-center justify-between gap-1">
        <div className="flex items-center gap-1.5">
          <Gauge className="size-3.5 text-amber-400" />
          <span className="text-[11px] font-medium text-neutral-400">Tires</span>
        </div>
        <button
          type="button"
          onClick={() => setUnit((u) => (u === "PSI" ? "BAR" : "PSI"))}
          className="rounded-md bg-black/[0.06] dark:bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold text-neutral-700 dark:text-neutral-200 hover:opacity-80"
        >
          {unit}
        </button>
      </div>

      <div className="relative my-auto grid grid-cols-2 gap-2">
        {tires.map((t) => {
          const isLow = t.psi < 33
          return (
            <div
              key={t.pos}
              className={cn(
                "rounded-xl border px-2 py-1.5 text-center tabular-nums",
                isLow
                  ? "border-amber-500/40 bg-amber-500/10"
                  : "border-black/[0.06] dark:border-white/[0.08] bg-black/[0.02] dark:bg-white/[0.03]"
              )}
            >
              <div className="text-[9px] font-medium text-neutral-400">
                {t.pos}
              </div>
              <div
                className={cn(
                  "text-sm font-semibold",
                  isLow
                    ? "text-amber-400"
                    : "text-neutral-900 dark:text-white"
                )}
              >
                {formatVal(t.psi)}
              </div>
            </div>
          )
        })}
      </div>

      <div className="flex items-center justify-between text-[10px]">
        <VelocityWidgetBadge
          className={
            lowCount > 0
              ? "text-amber-400 border-amber-500/25 bg-amber-500/10"
              : "text-emerald-400 border-emerald-500/25 bg-emerald-500/10"
          }
        >
          {lowCount > 0 ? `${lowCount} Low` : "All Nominal"}
        </VelocityWidgetBadge>
        <span className="tabular-nums text-neutral-400">Target 36 {unit}</span>
      </div>
    </VelocityWidget>
  )
}
