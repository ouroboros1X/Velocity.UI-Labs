"use client"

import * as React from "react"
import { Moon } from "lucide-react"
import { VelocityWidget, VelocityWidgetBadge, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const STAGES = [
  { name: "Deep", mins: 112, pct: 25, color: "bg-indigo-500" },
  { name: "REM", mins: 98, pct: 22, color: "bg-sky-500" },
  { name: "Light", mins: 218, pct: 49, color: "bg-emerald-500" },
  { name: "Awake", mins: 18, pct: 4, color: "bg-amber-400" },
]

export interface SleepStagesSummaryProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function SleepStagesSummary({ surface = "obsidian", className }: SleepStagesSummaryProps) {
  const [selected, setSelected] = React.useState(0)
  const active = STAGES[selected]

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-400">
            <Moon className="h-3.5 w-3.5" />
          </span>
          <div>
            <div className="text-xs font-bold">7h 26m Sleep</div>
            <div className="text-[10px] text-zinc-500">11:18 PM → 06:44 AM</div>
          </div>
        </div>
        <VelocityWidgetBadge className="border-indigo-500/30 bg-indigo-500/10 text-indigo-400 font-mono">
          Score 89
        </VelocityWidgetBadge>
      </div>

      <div className="my-auto space-y-2.5">
        <div className="flex h-3.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-white/[0.08]">
          {STAGES.map((st, idx) => (
            <button
              key={st.name}
              type="button"
              aria-label={`Select ${st.name} stage`}
              onClick={() => setSelected(idx)}
              className={cn(st.color, "h-full transition-opacity", selected !== idx && "opacity-60 hover:opacity-85")}
              style={{ width: `${st.pct}%` }}
            />
          ))}
        </div>

        <div className="grid grid-cols-4 gap-1.5">
          {STAGES.map((st, idx) => (
            <button
              key={st.name}
              type="button"
              onClick={() => setSelected(idx)}
              className={cn(
                "rounded-xl border px-2 py-1.5 text-left transition",
                selected === idx
                  ? "border-indigo-500/40 bg-indigo-500/10"
                  : "border-black/[0.06] dark:border-white/[0.07]",
              )}
            >
              <div className="flex items-center gap-1 text-[10px] text-zinc-500">
                <span className={cn("h-1.5 w-1.5 rounded-full", st.color)} />
                {st.name}
              </div>
              <div className="mt-0.5 font-mono text-xs font-bold">{st.mins}m</div>
            </button>
          ))}
        </div>
      </div>

      <div className="text-[10px] text-zinc-500">
        {active.name} stage accounted for {active.pct}% ({active.mins} min) of total sleep.
      </div>
    </VelocityWidget>
  )
}
