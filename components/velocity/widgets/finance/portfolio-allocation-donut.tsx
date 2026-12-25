"use client"

import * as React from "react"
import { Download } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, useExportData, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const SLICES = [
  { name: "Equities", pct: 52, amount: "$74,880", color: "#10b981" },
  { name: "Index ETFs", pct: 26, amount: "$37,440", color: "#38bdf8" },
  { name: "Treasury Cash", pct: 14, amount: "$20,160", color: "#a855f7" },
  { name: "Digital Assets", pct: 8, amount: "$11,520", color: "#f59e0b" },
]

export interface PortfolioAllocationDonutProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function PortfolioAllocationDonut({ surface = "obsidian", className }: PortfolioAllocationDonutProps) {
  const [active, setActive] = React.useState(0)
  const { exportCsv, lastExported } = useExportData()
  const r = 64
  const c = 2 * Math.PI * r

  let acc = 0
  const arcs = SLICES.map((s) => {
    const len = (s.pct / 100) * c
    const offset = -acc
    acc += len
    return { ...s, len, offset }
  })

  const current = SLICES[active]

  return (
    <VelocityWidget size="lg" surface={surface} className={cn("justify-between gap-4", className)}>
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold">Portfolio Allocation</h3>
          <p className="text-[11px] text-zinc-500">{lastExported ? `Saved ${lastExported}` : "Net value $144,000.00"}</p>
        </div>
        <VelocityWidgetAction
          aria-label="Export CSV"
          onClick={() =>
            exportCsv(
              "velocity-portfolio",
              SLICES.map((s) => ({ asset: s.name, share_pct: s.pct, value: s.amount })),
            )
          }
          className="h-8 gap-1.5 px-3 text-[11px] font-medium"
        >
          <Download className="h-3.5 w-3.5" />
          Export CSV
        </VelocityWidgetAction>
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
              strokeWidth={active === idx ? 18 : 13}
              strokeDasharray={`${a.len - 2} ${c}`}
              strokeDashoffset={a.offset}
              onClick={() => setActive(idx)}
              className="cursor-pointer transition-all duration-300"
            />
          ))}
        </svg>
        <div className="pointer-events-none absolute text-center">
          <div className="text-[10px] font-medium text-zinc-500">{current.name}</div>
          <div className="font-mono text-2xl font-bold">{current.pct}%</div>
          <div className="font-mono text-xs text-emerald-500">{current.amount}</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {SLICES.map((s, idx) => (
          <button
            key={s.name}
            type="button"
            onClick={() => setActive(idx)}
            className={cn(
              "flex items-center justify-between rounded-2xl border px-3 py-2 text-left text-xs transition",
              active === idx
                ? "border-emerald-500/40 bg-emerald-500/10"
                : "border-black/[0.06] dark:border-white/[0.07] bg-zinc-50/70 dark:bg-white/[0.03]",
            )}
          >
            <span className="flex items-center gap-2 truncate">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: s.color }} />
              <span className="truncate font-medium">{s.name}</span>
            </span>
            <span className="font-mono font-bold">{s.pct}%</span>
          </button>
        ))}
      </div>
    </VelocityWidget>
  )
}
