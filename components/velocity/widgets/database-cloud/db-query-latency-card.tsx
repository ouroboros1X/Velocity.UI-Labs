"use client"

import * as React from "react"
import { Database } from "lucide-react"
import { VelocityWidget, VelocityWidgetBadge, type VelocityWidgetSurface } from "../_core"

export interface DbQueryLatencyCardProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function DbQueryLatencyCard({ surface = "obsidian", className }: DbQueryLatencyCardProps) {
  const [pts, setPts] = React.useState([36, 42, 39, 44, 41, 38, 43])
  const [p50, setP50] = React.useState(4.2)
  const [p99, setP99] = React.useState(18.6)

  React.useEffect(() => {
    const id = window.setInterval(() => {
      setP50((v) => Number((3.8 + ((v * 7) % 1.4)).toFixed(1)))
      setP99((v) => Number((16.2 + ((v * 3) % 4.5)).toFixed(1)))
      setPts((prev) => [...prev.slice(1), 32 + ((prev[prev.length - 1] * 5 + 3) % 22)])
    }, 2200)
    return () => window.clearInterval(id)
  }, [])

  const path = pts.map((y, i) => `${i === 0 ? "M" : "L"} ${i * 36} ${68 - y}`).join(" ")

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold">
          <Database className="h-3.5 w-3.5 text-emerald-500" />
          Postgres Primary
        </span>
        <VelocityWidgetBadge className="font-mono text-emerald-500">42 / 100 conns</VelocityWidgetBadge>
      </div>

      <div className="my-auto flex items-center justify-between gap-4">
        <div className="flex gap-5 font-mono">
          <div>
            <div className="text-[10px] text-zinc-500">Read P50</div>
            <div className="text-2xl font-bold">{p50}ms</div>
          </div>
          <div>
            <div className="text-[10px] text-zinc-500">Write P99</div>
            <div className="text-2xl font-bold text-amber-400">{p99}ms</div>
          </div>
        </div>
        <svg viewBox="0 0 216 64" className="h-14 w-44 overflow-visible">
          <path d={path} fill="none" stroke="#10b981" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      <div className="text-[10px] font-mono text-zinc-500">Replication lag 0.8ms · NVMe Pool</div>
    </VelocityWidget>
  )
}
