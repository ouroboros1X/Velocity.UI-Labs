"use client"

import * as React from "react"
import { TrendingUp } from "lucide-react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const SERIES: Record<"1D" | "1W" | "1M", { delta: string; price: string; pts: number[] }> = {
  "1D": { delta: "+2.41%", price: "$248.60", pts: [42, 40, 44, 38, 46, 51, 49, 58, 62, 60, 68] },
  "1W": { delta: "+6.85%", price: "$248.60", pts: [30, 36, 33, 41, 45, 43, 52, 56, 59, 64, 68] },
  "1M": { delta: "+14.2%", price: "$248.60", pts: [18, 22, 28, 24, 35, 39, 44, 50, 54, 63, 68] },
}

export interface StockTickerSparkProps {
  surface?: VelocityWidgetSurface
  symbol?: string
  company?: string
  className?: string
}

export function StockTickerSpark({
  surface = "obsidian",
  symbol = "VLCT",
  company = "Velocity Labs",
  className,
}: StockTickerSparkProps) {
  const [range, setRange] = React.useState<"1D" | "1W" | "1M">("1D")
  const data = SERIES[range]
  const path = data.pts
    .map((y, i) => `${i === 0 ? "M" : "L"} ${i * 18} ${80 - y}`)
    .join(" ")

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-start justify-between">
        <div>
          <div className="text-xs font-bold tracking-tight">{symbol}</div>
          <div className="text-[10px] text-zinc-500">{company}</div>
        </div>
        <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-500">
          <TrendingUp className="h-2.5 w-2.5" />
          {data.delta}
        </span>
      </div>

      <div className="my-auto">
        <div className="font-mono text-2xl font-bold tracking-tight">{data.price}</div>
        <svg viewBox="0 0 180 76" className="mt-1 h-14 w-full overflow-visible">
          <defs>
            <linearGradient id="vlct-spark-fill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={`${path} L 180 80 L 0 80 Z`} fill="url(#vlct-spark-fill)" />
          <path d={path} fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      <div className="grid grid-cols-3 gap-1">
        {(["1D", "1W", "1M"] as const).map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setRange(r)}
            className={cn(
              "rounded-lg py-1 font-mono text-[10px] font-medium transition",
              range === r ? "bg-emerald-500 text-zinc-950 font-bold" : "text-zinc-500 hover:bg-zinc-200/60 dark:hover:bg-white/5",
            )}
          >
            {r}
          </button>
        ))}
      </div>
    </VelocityWidget>
  )
}
