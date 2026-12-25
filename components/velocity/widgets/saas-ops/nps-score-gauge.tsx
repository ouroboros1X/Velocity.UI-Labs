"use client"

import * as React from "react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"

export interface NpsScoreGaugeProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function NpsScoreGauge({ surface = "obsidian", className }: NpsScoreGaugeProps) {
  const [quarter, setQuarter] = React.useState<"Q4" | "Q3">("Q4")
  const score = quarter === "Q4" ? 72 : 66
  const arcLen = 141.37
  const offset = arcLen * (1 - (score + 100) / 200)

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between text-[10px]">
        <span className="font-semibold">NPS Score</span>
        <button
          type="button"
          onClick={() => setQuarter((q) => (q === "Q4" ? "Q3" : "Q4"))}
          className="font-mono font-semibold text-emerald-500"
        >
          {quarter} 2026
        </button>
      </div>

      <div className="relative mx-auto my-auto flex flex-col items-center">
        <svg viewBox="0 0 120 72" className="h-24 w-32">
          <path d="M 15 62 A 45 45 0 0 1 105 62" fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="8.5" strokeLinecap="round" />
          <path
            d="M 15 62 A 45 45 0 0 1 105 62"
            fill="none"
            stroke="#10b981"
            strokeWidth="8.5"
            strokeLinecap="round"
            strokeDasharray={arcLen}
            strokeDashoffset={offset}
            className="transition-all duration-300"
          />
        </svg>
        <div className="-mt-7 text-center">
          <div className="font-mono text-2xl font-bold leading-none">+{score}</div>
          <div className="mt-0.5 text-[9px] text-emerald-500 font-semibold">Excellent</div>
        </div>
      </div>

      <div className="grid grid-cols-3 text-center font-mono text-[9px] text-zinc-500">
        <span className="text-emerald-500">79% Pro</span>
        <span>14% Pas</span>
        <span className="text-rose-500">7% Det</span>
      </div>
    </VelocityWidget>
  )
}
