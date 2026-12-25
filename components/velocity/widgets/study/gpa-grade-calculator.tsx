"use client"

import * as React from "react"
import { TrendingUp } from "lucide-react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const SEMESTERS = {
  S5: { gpa: "8.86", delta: "+0.18", credits: 22 },
  S6: { gpa: "9.04", delta: "+0.18", credits: 24 },
  S7: { gpa: "9.24", delta: "+0.20", credits: 21 },
}

export interface GpaGradeCalculatorProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function GpaGradeCalculator({ surface = "obsidian", className }: GpaGradeCalculatorProps) {
  const [sem, setSem] = React.useState<keyof typeof SEMESTERS>("S7")
  const d = SEMESTERS[sem]

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between text-[10px]">
        <span className="font-semibold">CGPA</span>
        <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-500/15 px-1.5 py-0.5 font-mono font-bold text-emerald-500">
          <TrendingUp className="h-2.5 w-2.5" />
          {d.delta}
        </span>
      </div>

      <div className="my-auto text-center">
        <div className="font-mono text-4xl font-bold tracking-tight">{d.gpa}</div>
        <div className="mt-0.5 font-mono text-[10px] text-zinc-500">{d.credits} credits earned</div>
      </div>

      <div className="grid grid-cols-3 gap-1">
        {(Object.keys(SEMESTERS) as (keyof typeof SEMESTERS)[]).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setSem(k)}
            className={cn(
              "rounded-lg py-1 font-mono text-[10px] font-semibold transition",
              sem === k ? "bg-emerald-500 text-zinc-950" : "text-zinc-500 hover:bg-zinc-200/60 dark:hover:bg-white/5",
            )}
          >
            {k}
          </button>
        ))}
      </div>
    </VelocityWidget>
  )
}
