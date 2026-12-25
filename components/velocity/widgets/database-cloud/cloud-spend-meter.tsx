"use client"

import * as React from "react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const SERVICES = [
  { name: "Compute", cost: 142.0, color: "bg-emerald-500" },
  { name: "DB", cost: 88.4, color: "bg-sky-500" },
  { name: "Bandwidth", cost: 52.0, color: "bg-violet-500" },
  { name: "Storage", cost: 30.0, color: "bg-amber-400" },
]

export interface CloudSpendMeterProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function CloudSpendMeter({ surface = "obsidian", className }: CloudSpendMeterProps) {
  const [idx, setIdx] = React.useState(0)
  const total = 312.4
  const proj = 420.0

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-baseline justify-between">
        <div>
          <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">Cloud Spend MTD</span>
          <div className="font-mono text-2xl font-bold">${total.toFixed(2)}</div>
        </div>
        <div className="text-right font-mono text-[10px] text-zinc-500">
          Projected <strong className="text-zinc-900 dark:text-zinc-100">${proj.toFixed(2)}</strong>
        </div>
      </div>

      <div className="my-auto flex h-3 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-white/[0.08]">
        {SERVICES.map((s, i) => (
          <button
            key={s.name}
            type="button"
            onClick={() => setIdx(i)}
            className={cn(s.color, "h-full transition-opacity", idx !== i && "opacity-70 hover:opacity-100")}
            style={{ width: `${(s.cost / total) * 100}%` }}
          />
        ))}
      </div>

      <div className="grid grid-cols-4 gap-1.5">
        {SERVICES.map((s, i) => (
          <button
            key={s.name}
            type="button"
            onClick={() => setIdx(i)}
            className="text-left"
          >
            <div className="flex items-center gap-1 text-[9px] text-zinc-500">
              <span className={cn("h-1.5 w-1.5 rounded-full", s.color)} />
              {s.name}
            </div>
            <div className="font-mono text-[11px] font-bold">${s.cost.toFixed(0)}</div>
          </button>
        ))}
      </div>
    </VelocityWidget>
  )
}
