"use client"

import * as React from "react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"

export interface ReturnRateGaugeProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ReturnRateGauge({ surface = "obsidian", className }: ReturnRateGaugeProps) {
  const [reason, setReason] = React.useState<"Sizing" | "Damaged">("Sizing")
  const rate = reason === "Sizing" ? 1.8 : 0.4
  const arcLen = 141.37
  const offset = arcLen * (1 - Math.min(1, rate / 10))

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between text-[10px]">
        <span className="font-semibold">Return Rate</span>
        <span className="font-mono font-bold text-emerald-500">-0.4% MoM</span>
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
          <div className="font-mono text-2xl font-bold leading-none">{rate}%</div>
          <div className="mt-0.5 text-[9px] text-zinc-500">Benchmark &lt;3%</div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setReason((r) => (r === "Sizing" ? "Damaged" : "Sizing"))}
        className="w-full rounded-full border border-black/[0.08] dark:border-white/[0.1] py-1 text-[10px] font-medium text-zinc-500"
      >
        Top reason: <strong className="text-zinc-900 dark:text-zinc-100">{reason}</strong>
      </button>
    </VelocityWidget>
  )
}
