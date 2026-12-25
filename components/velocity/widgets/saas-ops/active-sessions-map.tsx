"use client"

import * as React from "react"
import { Globe } from "lucide-react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"

const COUNTRIES = [
  { code: "IN", pct: 38, color: "bg-emerald-500" },
  { code: "US", pct: 29, color: "bg-sky-500" },
  { code: "DE", pct: 14, color: "bg-violet-500" },
  { code: "GB", pct: 11, color: "bg-amber-400" },
]

export interface ActiveSessionsMapProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ActiveSessionsMap({ surface = "obsidian", className }: ActiveSessionsMapProps) {
  const [total, setTotal] = React.useState(1284)

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between text-[10px]">
        <span className="inline-flex items-center gap-1 font-semibold">
          <Globe className="h-3.5 w-3.5 text-emerald-500" />
          Sessions
        </span>
        <button
          type="button"
          onClick={() => setTotal((t) => t + 14)}
          className="font-mono font-bold text-emerald-500"
        >
          {total.toLocaleString()}
        </button>
      </div>

      <div className="my-auto space-y-2">
        {COUNTRIES.map((c) => (
          <div key={c.code} className="space-y-0.5">
            <div className="flex justify-between font-mono text-[10px]">
              <span className="font-semibold">{c.code}</span>
              <span className="text-zinc-500">{c.pct}%</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-white/[0.08]">
              <div className={`h-full rounded-full ${c.color}`} style={{ width: `${c.pct}%` }} />
            </div>
          </div>
        ))}
      </div>
    </VelocityWidget>
  )
}
