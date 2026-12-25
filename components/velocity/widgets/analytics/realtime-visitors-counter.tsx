"use client"

import * as React from "react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"

export interface RealtimeVisitorsCounterProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function RealtimeVisitorsCounter({ surface = "obsidian", className }: RealtimeVisitorsCounterProps) {
  const [bars, setBars] = React.useState([38, 44, 52, 46, 61, 58, 70, 66, 74, 68, 82, 76])
  const [count, setCount] = React.useState(418)

  React.useEffect(() => {
    const id = window.setInterval(() => {
      setCount((c) => c + ((c * 3) % 7) - 3)
      setBars((prev) => {
        const next = 40 + ((prev[prev.length - 1] * 17 + 11) % 52)
        return [...prev.slice(1), next]
      })
    }, 1800)
    return () => window.clearInterval(id)
  }, [])

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between text-[10px]">
        <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-500">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
          Live Visitors
        </span>
        <span className="font-mono text-zinc-500">Now</span>
      </div>

      <div className="my-auto">
        <div className="font-mono text-4xl font-bold tracking-tight">{count}</div>
        <div className="text-[10px] text-zinc-500">Active sessions across regions</div>
      </div>

      <div className="flex h-10 items-end gap-1">
        {bars.map((v, i) => (
          <span
            key={i}
            className="flex-1 rounded-sm bg-emerald-500/75 transition-all duration-300"
            style={{ height: `${v}%` }}
          />
        ))}
      </div>
    </VelocityWidget>
  )
}
