"use client"

import * as React from "react"
import { Flame, Check } from "lucide-react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const LETTERS = ["M", "T", "W", "T", "F", "S", "S"]

export interface StudyStreakFlameProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function StudyStreakFlame({ surface = "obsidian", className }: StudyStreakFlameProps) {
  const [checked, setChecked] = React.useState([true, true, true, true, true, true, true])
  const streak = 14 + checked.filter(Boolean).length

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between text-[10px]">
        <span className="inline-flex items-center gap-1 font-semibold text-amber-500">
          <Flame className="h-3.5 w-3.5 fill-current" />
          Study Streak
        </span>
        <span className="font-mono text-zinc-500">90m / 90m</span>
      </div>

      <div className="my-auto text-center">
        <div className="font-mono text-4xl font-bold tracking-tight">{streak}</div>
        <div className="text-[10px] font-medium text-zinc-500">consecutive days</div>
      </div>

      <div className="grid grid-cols-7 gap-1">
        {LETTERS.map((ltr, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setChecked((prev) => prev.map((v, i) => (i === idx ? !v : v)))}
            className="flex flex-col items-center gap-1"
          >
            <span
              className={cn(
                "flex h-5 w-5 items-center justify-center rounded-full border transition",
                checked[idx]
                  ? "border-amber-500 bg-amber-500 text-zinc-950"
                  : "border-zinc-300 dark:border-zinc-700",
              )}
            >
              {checked[idx] && <Check className="h-2.5 w-2.5 stroke-[3]" />}
            </span>
            <span className="font-mono text-[8px] text-zinc-500">{ltr}</span>
          </button>
        ))}
      </div>
    </VelocityWidget>
  )
}
