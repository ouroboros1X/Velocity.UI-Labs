"use client"

import * as React from "react"
import { Activity } from "lucide-react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"

const REGIONS = [
  { code: "bom1", ms: 42, bars: [38, 44, 41, 46, 39, 43, 42] },
  { code: "iad1", ms: 18, bars: [19, 17, 21, 18, 16, 19, 18] },
  { code: "fra1", ms: 26, bars: [25, 29, 27, 24, 28, 25, 26] },
]

export interface ApiLatencyMonitorProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ApiLatencyMonitor({ surface = "obsidian", className }: ApiLatencyMonitorProps) {
  const [idx, setIdx] = React.useState(0)
  const r = REGIONS[idx]

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between text-[10px]">
        <span className="inline-flex items-center gap-1 font-semibold">
          <Activity className="h-3.5 w-3.5 text-emerald-500" />
          P95 Edge
        </span>
        <button
          type="button"
          onClick={() => setIdx((i) => (i + 1) % REGIONS.length)}
          className="rounded-full border border-black/[0.08] dark:border-white/[0.1] px-2 py-0.5 font-mono text-[9px] font-bold"
        >
          {r.code}
        </button>
      </div>

      <div className="my-auto">
        <div className="font-mono text-4xl font-bold tracking-tight">
          {r.ms}
          <span className="ml-0.5 text-sm font-normal text-zinc-500">ms</span>
        </div>
        <div className="text-[10px] text-emerald-500 font-medium">Optimal routing</div>
      </div>

      <div className="flex h-9 items-end gap-1">
        {r.bars.map((val, i) => (
          <span key={i} className="flex-1 rounded-sm bg-sky-500/80" style={{ height: `${Math.min(100, val * 2)}%` }} />
        ))}
      </div>
    </VelocityWidget>
  )
}
