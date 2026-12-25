"use client"

import * as React from "react"
import { Moon } from "lucide-react"
import { VelocityWidget, VelocityWidgetBadge, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const STAGES = [
  { name: "Deep", mins: 108, pct: 23, color: "bg-indigo-500" },
  { name: "REM", mins: 96, pct: 21, color: "bg-sky-500" },
  { name: "Core", mins: 240, pct: 52, color: "bg-emerald-500" },
  { name: "Awake", mins: 18, pct: 4, color: "bg-amber-400" },
]

export interface SleepStagesBarProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function SleepStagesBar({ surface = "obsidian", className }: SleepStagesBarProps) {
  const [selected, setSelected] = React.useState(0)
  const active = STAGES[selected]

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Moon className="h-4 w-4 text-indigo-400" />
          <div>
            <div className="text-xs font-bold">7h 42m Total Sleep</div>
            <div className="text-[10px] text-zinc-500">11:12 PM → 06:54 AM</div>
          </div>
        </div>
        <VelocityWidgetBadge className="border-indigo-500/30 bg-indigo-500/10 text-indigo-400 font-mono">
          Score 88
        </VelocityWidgetBadge>
      </div>

      <div className="my-auto space-y-2.5">
        <div className="flex h-3.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-white/[0.08]">
          {STAGES.map((st, idx) => (
            <button
              key={st.name}
              type="button"
              onClick={() => setSelected(idx)}
              className={cn(st.color, "h-full transition-opacity", selected !== idx && "opacity-60 hover:opacity-90")}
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
              <div className="font-mono text-xs font-bold">{st.mins}m</div>
            </button>
          ))}
        </div>
      </div>

      <div className="text-[10px] text-zinc-500">
        {active.name}: {active.mins} min ({active.pct}% of sleep session)
      </div>
    </VelocityWidget>
  )
}
