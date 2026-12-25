"use client"

import * as React from "react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"

export interface GoalRingMetric {
  label: string
  current: number
  target: number
  color: string
}

export interface DailyGoalsRingsProps {
  surface?: VelocityWidgetSurface
  metrics?: GoalRingMetric[]
  className?: string
}

const DEFAULT_METRICS: GoalRingMetric[] = [
  { label: "Deep Work", current: 4.5, target: 6, color: "#10b981" },
  { label: "Commits", current: 14, target: 16, color: "#38bdf8" },
  { label: "Exercise", current: 35, target: 45, color: "#f43f5e" },
]

export function DailyGoalsRings({ surface = "obsidian", metrics = DEFAULT_METRICS, className }: DailyGoalsRingsProps) {
  const [activeIdx, setActiveIdx] = React.useState(0)
  const active = metrics[activeIdx] ?? metrics[0]

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-semibold">Daily Rings</span>
        <span className="font-mono text-[10px] text-zinc-500">
          {Math.round((active.current / active.target) * 100)}%
        </span>
      </div>

      <div className="relative mx-auto my-auto flex h-24 w-24 items-center justify-center">
        <svg className="h-24 w-24 -rotate-90" viewBox="0 0 100 100">
          {metrics.map((m, idx) => {
            const r = 42 - idx * 10
            const c = 2 * Math.PI * r
            const pct = Math.min(1, m.current / m.target)
            return (
              <g key={m.label} onClick={() => setActiveIdx(idx)} className="cursor-pointer">
                <circle cx="50" cy="50" r={r} fill="none" stroke={m.color} strokeOpacity="0.16" strokeWidth="7" />
                <circle
                  cx="50"
                  cy="50"
                  r={r}
                  fill="none"
                  stroke={m.color}
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray={c}
                  strokeDashoffset={c * (1 - pct)}
                  className="transition-all duration-300"
                />
              </g>
            )
          })}
        </svg>
      </div>

      <div className="flex items-center justify-between gap-1">
        {metrics.map((m, idx) => (
          <button
            key={m.label}
            type="button"
            onClick={() => setActiveIdx(idx)}
            className={`truncate rounded-md px-1.5 py-0.5 text-[9px] font-medium transition ${
              activeIdx === idx ? "bg-zinc-900 text-white dark:bg-white/15 dark:text-white" : "text-zinc-500"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>
    </VelocityWidget>
  )
}
