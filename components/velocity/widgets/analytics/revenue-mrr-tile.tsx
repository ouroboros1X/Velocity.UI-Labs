"use client"

import * as React from "react"
import { TrendingUp } from "lucide-react"
import { VelocityWidget, VelocityWidgetBadge, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const WINDOWS = {
  "1M": { mrr: "$48,920", delta: "+18.4%", pts: [38, 42, 47, 51, 56, 63, 70] },
  "3M": { mrr: "$48,920", delta: "+31.2%", pts: [25, 31, 38, 44, 52, 60, 70] },
  "1Y": { mrr: "$48,920", delta: "+114%", pts: [14, 21, 29, 36, 48, 58, 70] },
}

export interface RevenueMrrTileProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function RevenueMrrTile({ surface = "obsidian", className }: RevenueMrrTileProps) {
  const [span, setSpan] = React.useState<keyof typeof WINDOWS>("1M")
  const d = WINDOWS[span]
  const path = d.pts.map((y, i) => `${i === 0 ? "M" : "L"} ${i * 36} ${75 - y}`).join(" ")

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-start justify-between">
        <div>
          <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">Monthly Recurring Revenue</span>
          <div className="mt-1 flex items-center gap-2">
            <span className="font-mono text-3xl font-bold tracking-tight">{d.mrr}</span>
            <VelocityWidgetBadge className="border-emerald-500/30 bg-emerald-500/10 text-emerald-500 font-mono">
              <TrendingUp className="h-3 w-3" />
              {d.delta}
            </VelocityWidgetBadge>
          </div>
        </div>
        <div className="flex rounded-full border border-black/[0.08] dark:border-white/[0.08] p-0.5 text-[10px]">
          {(["1M", "3M", "1Y"] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setSpan(k)}
              className={cn(
                "rounded-full px-2 py-0.5 font-mono font-semibold transition",
                span === k ? "bg-emerald-500 text-zinc-950" : "text-zinc-500",
              )}
            >
              {k}
            </button>
          ))}
        </div>
      </div>

      <svg viewBox="0 0 216 74" className="my-auto h-16 w-full overflow-visible">
        <defs>
          <linearGradient id="vel-mrr-area" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={`${path} L 216 75 L 0 75 Z`} fill="url(#vel-mrr-area)" />
        <path d={path} fill="none" stroke="#10b981" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </VelocityWidget>
  )
}
