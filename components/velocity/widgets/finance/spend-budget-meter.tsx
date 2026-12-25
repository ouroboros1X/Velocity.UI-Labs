"use client"

import * as React from "react"
import { VelocityWidget, VelocityWidgetBadge, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const BUCKETS = [
  { name: "Compute", spent: 1840, cap: 2400, color: "bg-emerald-500" },
  { name: "AI Tokens", spent: 960, cap: 1200, color: "bg-sky-500" },
  { name: "Bandwidth", spent: 420, cap: 800, color: "bg-violet-500" },
]

export interface SpendBudgetMeterProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function SpendBudgetMeter({ surface = "obsidian", className }: SpendBudgetMeterProps) {
  const [selected, setSelected] = React.useState(0)
  const totalSpent = BUCKETS.reduce((s, b) => s + b.spent, 0)
  const totalCap = BUCKETS.reduce((s, b) => s + b.cap, 0)
  const pct = Math.round((totalSpent / totalCap) * 100)
  const b = BUCKETS[selected]

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-bold">Monthly Burn Cap</span>
          <div className="font-mono text-[11px] text-zinc-500">
            ${totalSpent.toLocaleString()} of ${totalCap.toLocaleString()} ({pct}%)
          </div>
        </div>
        <VelocityWidgetBadge className="text-emerald-500 font-mono">
          ${(totalCap - totalSpent).toLocaleString()} left
        </VelocityWidgetBadge>
      </div>

      <div className="my-auto space-y-2.5">
        <div className="flex h-3 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-white/[0.08]">
          {BUCKETS.map((item, idx) => (
            <button
              key={item.name}
              type="button"
              aria-label={`Select ${item.name}`}
              onClick={() => setSelected(idx)}
              className={cn(item.color, "h-full transition-opacity", selected !== idx && "opacity-55 hover:opacity-80")}
              style={{ width: `${(item.spent / totalCap) * 100}%` }}
            />
          ))}
        </div>

        <div className="grid grid-cols-3 gap-2">
          {BUCKETS.map((item, idx) => (
            <button
              key={item.name}
              type="button"
              onClick={() => setSelected(idx)}
              className={cn(
                "rounded-xl border p-2 text-left transition",
                selected === idx
                  ? "border-emerald-500/40 bg-emerald-500/10"
                  : "border-black/[0.06] dark:border-white/[0.07]",
              )}
            >
              <div className="flex items-center gap-1.5 text-[10px] font-medium">
                <span className={cn("h-2 w-2 rounded-full", item.color)} />
                {item.name}
              </div>
              <div className="mt-1 font-mono text-xs font-bold">${item.spent}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between text-[10px] text-zinc-500">
        <span>{b.name} cap utilization</span>
        <span className="font-mono font-semibold">{Math.round((b.spent / b.cap) * 100)}% of ${b.cap}</span>
      </div>
    </VelocityWidget>
  )
}
