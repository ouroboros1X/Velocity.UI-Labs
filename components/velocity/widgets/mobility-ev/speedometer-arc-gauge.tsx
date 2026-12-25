"use client"

import * as React from "react"
import { Activity } from "lucide-react"
import {
  VelocityWidget,
  VelocityWidgetBadge,
  type VelocityWidgetSurface,
} from "../_core"
import { cn } from "@/lib/utils"

const MODES = [
  { name: "Eco", speed: 62, limit: 80 },
  { name: "Sport", speed: 108, limit: 120 },
  { name: "Track", speed: 148, limit: 180 },
]

export interface SpeedometerArcGaugeProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function SpeedometerArcGauge({
  surface = "obsidian",
  className,
}: SpeedometerArcGaugeProps) {
  const [idx, setIdx] = React.useState(1)
  const mode = MODES[idx]
  const pct = Math.min(1, mode.speed / 200)

  const radius = 38
  const semiCircumference = Math.PI * radius
  const dashOffset = semiCircumference * (1 - pct)

  return (
    <VelocityWidget
      size="sm"
      surface={surface}
      className={cn("p-3.5 justify-between", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Activity className="size-3.5 text-sky-400" />
          <span className="text-[11px] font-medium text-neutral-400">Drive</span>
        </div>
        <button
          type="button"
          onClick={() => setIdx((i) => (i + 1) % MODES.length)}
          className="rounded-md bg-black/[0.06] dark:bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold text-neutral-700 dark:text-neutral-200"
        >
          {mode.name}
        </button>
      </div>

      <div className="relative flex flex-col items-center justify-center my-auto">
        <svg viewBox="0 0 100 58" className="w-[122px] h-[70px]" aria-hidden="true">
          <path
            d="M 12 50 A 38 38 0 0 1 88 50"
            fill="none"
            stroke="currentColor"
            strokeWidth="7"
            strokeLinecap="round"
            className="text-neutral-200 dark:text-white/10"
          />
          <path
            d="M 12 50 A 38 38 0 0 1 88 50"
            fill="none"
            stroke={mode.name === "Track" ? "#f59e0b" : "#38bdf8"}
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={semiCircumference}
            strokeDashoffset={dashOffset}
            className="transition-all duration-300"
          />
        </svg>
        <div className="-mt-6 text-center tabular-nums">
          <span className="text-xl font-semibold text-neutral-900 dark:text-white">
            {mode.speed}
          </span>
          <span className="ml-1 text-[10px] text-neutral-400">km/h</span>
        </div>
      </div>

      <div className="flex items-center justify-between text-[10px] tabular-nums">
        <span className="text-neutral-400">Cruise {mode.limit}</span>
        <VelocityWidgetBadge
          className={
            mode.name === "Track"
              ? "text-amber-400 border-amber-500/25 bg-amber-500/10"
              : "text-sky-400 border-sky-500/25 bg-sky-500/10"
          }
        >
          {mode.name} Mode
        </VelocityWidgetBadge>
      </div>
    </VelocityWidget>
  )
}
