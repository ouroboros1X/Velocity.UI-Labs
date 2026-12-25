"use client"

import * as React from "react"
import { Download } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, useExportData, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const SEGMENTS = {
  Worldwide: [
    { name: "Direct", value: 1640, color: "#10b981" },
    { name: "Search", value: 1184, color: "#38bdf8" },
    { name: "Referrals", value: 692, color: "#a855f7" },
    { name: "Socials", value: 430, color: "#f59e0b" },
  ],
  Desktop: [
    { name: "Direct", value: 1120, color: "#10b981" },
    { name: "Search", value: 840, color: "#38bdf8" },
    { name: "Referrals", value: 480, color: "#a855f7" },
    { name: "Socials", value: 210, color: "#f59e0b" },
  ],
  Mobile: [
    { name: "Direct", value: 520, color: "#10b981" },
    { name: "Search", value: 344, color: "#38bdf8" },
    { name: "Referrals", value: 212, color: "#a855f7" },
    { name: "Socials", value: 220, color: "#f59e0b" },
  ],
}

export interface TrafficSourcePieProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function TrafficSourcePie({ surface = "obsidian", className }: TrafficSourcePieProps) {
  const [scope, setScope] = React.useState<keyof typeof SEGMENTS>("Worldwide")
  const [hovered, setHovered] = React.useState<number>(0)
  const { exportCsv, lastExported } = useExportData()

  const rows = SEGMENTS[scope]
  const total = rows.reduce((s, r) => s + r.value, 0)
  const r = 62
  const c = 2 * Math.PI * r
  let acc = 0
  const arcs = rows.map((row) => {
    const len = (row.value / total) * c
    const offset = -acc
    acc += len
    return { ...row, len, offset }
  })

  const active = rows[hovered] ?? rows[0]

  return (
    <VelocityWidget size="lg" surface={surface} className={cn("justify-between gap-3", className)}>
      <div className="flex items-start justify-between">
        <div>
          <div className="text-xs font-semibold text-zinc-500">Traffic Source</div>
          <div className="font-mono text-3xl font-bold tracking-tight">{total.toLocaleString()}</div>
        </div>
        <div className="flex rounded-full border border-black/[0.08] dark:border-white/[0.08] p-0.5 text-[10px]">
          {(Object.keys(SEGMENTS) as (keyof typeof SEGMENTS)[]).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setScope(s)}
              className={cn(
                "rounded-full px-2.5 py-0.5 font-medium transition",
                scope === s ? "bg-emerald-500 text-zinc-950 font-semibold" : "text-zinc-500",
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="relative mx-auto my-auto flex h-44 w-44 items-center justify-center">
        <svg viewBox="0 0 160 160" className="h-44 w-44 -rotate-90">
          {arcs.map((a, idx) => (
            <circle
              key={a.name}
              cx="80"
              cy="80"
              r={r}
              fill="none"
              stroke={a.color}
              strokeWidth={hovered === idx ? 19 : 14}
              strokeDasharray={`${a.len - 2} ${c}`}
              strokeDashoffset={a.offset}
              onMouseEnter={() => setHovered(idx)}
              onClick={() => setHovered(idx)}
              className="cursor-pointer transition-all duration-300"
            />
          ))}
        </svg>
        <div className="pointer-events-none absolute text-center">
          <div className="text-[10px] text-zinc-500">{active.name}</div>
          <div className="font-mono text-xl font-bold">{active.value.toLocaleString()}</div>
          <div className="font-mono text-[10px] text-emerald-500">{Math.round((active.value / total) * 100)}%</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-1.5">
        {rows.map((row, idx) => (
          <button
            key={row.name}
            type="button"
            onClick={() => setHovered(idx)}
            className={cn(
              "flex items-center justify-between rounded-xl border px-2.5 py-1.5 text-xs transition",
              hovered === idx ? "border-emerald-500/40 bg-emerald-500/10" : "border-black/[0.06] dark:border-white/[0.07]",
            )}
          >
            <span className="flex items-center gap-1.5 font-medium">
              <span className="h-2 w-2 rounded-full" style={{ background: row.color }} />
              {row.name}
            </span>
            <span className="font-mono text-[11px] font-semibold">{row.value}</span>
          </button>
        ))}
      </div>

      <VelocityWidgetAction
        onClick={() =>
          exportCsv(`velocity-traffic-${scope.toLowerCase()}`, rows.map((x) => ({ source: x.name, visits: x.value })))
        }
        className="w-full gap-1.5 py-1.5 text-[11px] font-semibold"
      >
        <Download className="h-3.5 w-3.5" />
        {lastExported ? `Exported ${lastExported}` : "Export CSV"}
      </VelocityWidgetAction>
    </VelocityWidget>
  )
}
