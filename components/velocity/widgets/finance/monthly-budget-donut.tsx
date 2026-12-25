"use client"

import * as React from "react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const CATEGORIES = [
  { name: "Cloud", spent: 1120, color: "#10b981" },
  { name: "Design", spent: 540, color: "#38bdf8" },
  { name: "SaaS", spent: 490, color: "#a855f7" },
  { name: "Team", spent: 260, color: "#f59e0b" },
]

export interface MonthlyBudgetDonutProps {
  surface?: VelocityWidgetSurface
  budgetCap?: number
  className?: string
}

export function MonthlyBudgetDonut({ surface = "obsidian", budgetCap = 3500, className }: MonthlyBudgetDonutProps) {
  const [active, setActive] = React.useState(0)
  const totalSpent = CATEGORIES.reduce((s, c) => s + c.spent, 0)
  const r = 34
  const c = 2 * Math.PI * r

  let acc = 0
  const arcs = CATEGORIES.map((item) => {
    const len = (item.spent / budgetCap) * c
    const offset = -acc
    acc += len
    return { ...item, len, offset }
  })

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="my-auto grid grid-cols-[120px_1fr] items-center gap-4">
        <div className="relative flex h-28 w-28 items-center justify-center">
          <svg viewBox="0 0 88 88" className="h-28 w-28 -rotate-90">
            <circle cx="44" cy="44" r={r} fill="none" stroke="currentColor" strokeOpacity="0.1" strokeWidth="8" />
            {arcs.map((a, idx) => (
              <circle
                key={a.name}
                cx="44"
                cy="44"
                r={r}
                fill="none"
                stroke={a.color}
                strokeWidth={active === idx ? 10 : 8}
                strokeDasharray={`${a.len - 2} ${c}`}
                strokeDashoffset={a.offset}
                onClick={() => setActive(idx)}
                className="cursor-pointer transition-all"
              />
            ))}
          </svg>
          <div className="pointer-events-none absolute text-center">
            <div className="font-mono text-xs font-bold">${totalSpent.toLocaleString()}</div>
            <div className="text-[9px] text-zinc-500">of ${budgetCap.toLocaleString()}</div>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="text-xs font-bold">Monthly Spend</div>
          <div className="grid grid-cols-2 gap-1.5">
            {CATEGORIES.map((item, idx) => (
              <button
                key={item.name}
                type="button"
                onClick={() => setActive(idx)}
                className={cn(
                  "rounded-xl border px-2.5 py-1.5 text-left transition",
                  active === idx ? "border-emerald-500/40 bg-emerald-500/10" : "border-black/[0.06] dark:border-white/[0.07]",
                )}
              >
                <div className="flex items-center gap-1.5 text-[10px] text-zinc-500">
                  <span className="h-2 w-2 rounded-full" style={{ background: item.color }} />
                  {item.name}
                </div>
                <div className="font-mono text-xs font-bold">${item.spent}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </VelocityWidget>
  )
}
