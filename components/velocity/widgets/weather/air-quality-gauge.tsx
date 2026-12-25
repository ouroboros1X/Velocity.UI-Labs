"use client"

import * as React from "react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const POLLUTANTS = [
  { key: "AQI", value: 38, unit: "Good", pct: 22, color: "#10b981" },
  { key: "PM2.5", value: 11, unit: "µg/m³", pct: 28, color: "#38bdf8" },
  { key: "O₃", value: 44, unit: "ppb", pct: 40, color: "#f59e0b" },
]

export interface AirQualityGaugeProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function AirQualityGauge({ surface = "obsidian", className }: AirQualityGaugeProps) {
  const [tab, setTab] = React.useState(0)
  const metric = POLLUTANTS[tab]
  const arcLen = 141.37
  const offset = arcLen * (1 - metric.pct / 100)

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-semibold">Air Quality</span>
        <span className="font-mono text-[10px]" style={{ color: metric.color }}>
          {metric.unit}
        </span>
      </div>

      <div className="relative mx-auto my-auto flex flex-col items-center">
        <svg viewBox="0 0 120 72" className="h-24 w-32">
          <path
            d="M 15 62 A 45 45 0 0 1 105 62"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.12"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <path
            d="M 15 62 A 45 45 0 0 1 105 62"
            fill="none"
            stroke={metric.color}
            strokeWidth="9"
            strokeLinecap="round"
            strokeDasharray={arcLen}
            strokeDashoffset={offset}
            className="transition-all duration-300"
          />
        </svg>
        <div className="-mt-7 text-center">
          <div className="font-mono text-2xl font-bold leading-none">{metric.value}</div>
          <div className="mt-0.5 text-[9px] uppercase tracking-wider text-zinc-500">{metric.key}</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-1">
        {POLLUTANTS.map((p, idx) => (
          <button
            key={p.key}
            type="button"
            onClick={() => setTab(idx)}
            className={cn(
              "rounded-lg py-1 font-mono text-[10px] font-medium transition",
              tab === idx
                ? "bg-zinc-900 text-white dark:bg-white/15 dark:text-white"
                : "text-zinc-500 hover:bg-zinc-200/60 dark:hover:bg-white/5",
            )}
          >
            {p.key}
          </button>
        ))}
      </div>
    </VelocityWidget>
  )
}
