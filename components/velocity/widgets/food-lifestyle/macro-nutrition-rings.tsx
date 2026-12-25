"use client"

import * as React from "react"
import { Flame } from "lucide-react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const MEALS = {
  Today: {
    kcal: 1840,
    goalKcal: 2300,
    macros: [
      { label: "Protein", val: 138, goal: 160, color: "#10b981" },
      { label: "Carbs", val: 192, goal: 240, color: "#38bdf8" },
      { label: "Fats", val: 54, goal: 70, color: "#f59e0b" },
    ],
  },
  Weekly: {
    kcal: 2140,
    goalKcal: 2300,
    macros: [
      { label: "Protein", val: 152, goal: 160, color: "#10b981" },
      { label: "Carbs", val: 218, goal: 240, color: "#38bdf8" },
      { label: "Fats", val: 63, goal: 70, color: "#f59e0b" },
    ],
  },
}

export interface MacroNutritionRingsProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function MacroNutritionRings({
  surface = "obsidian",
  className,
}: MacroNutritionRingsProps) {
  const [period, setPeriod] = React.useState<"Today" | "Weekly">("Today")
  const data = MEALS[period]
  const r = 18
  const c = 2 * Math.PI * r

  return (
    <VelocityWidget
      size="md"
      surface={surface}
      className={cn("p-4 justify-between", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-medium text-neutral-400">
          <Flame className="size-3.5 text-amber-400" />
          <span>Nutrition Intake</span>
          <span className="ml-1 font-semibold tabular-nums text-neutral-900 dark:text-white">
            {data.kcal.toLocaleString()} / {data.goalKcal.toLocaleString()} kcal
          </span>
        </div>
        <div className="flex items-center gap-1 rounded-full bg-black/[0.05] dark:bg-white/[0.06] p-0.5 text-[11px]">
          {(["Today", "Weekly"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setPeriod(tab)}
              className={cn(
                "px-2.5 py-0.5 rounded-full font-medium transition-colors",
                period === tab
                  ? "bg-white text-neutral-900 shadow-xs dark:bg-white/15 dark:text-white"
                  : "text-neutral-500 dark:text-neutral-400"
              )}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 my-auto">
        {data.macros.map((m) => {
          const pct = Math.min(1, m.val / m.goal)
          const offset = c * (1 - pct)
          return (
            <div
              key={m.label}
              className="flex flex-col items-center rounded-xl border border-black/[0.06] dark:border-white/[0.07] bg-black/[0.02] dark:bg-white/[0.03] py-2.5 px-2"
            >
              <div className="relative size-11 flex items-center justify-center">
                <svg className="size-full -rotate-90" viewBox="0 0 44 44" aria-hidden="true">
                  <circle
                    cx="22"
                    cy="22"
                    r={r}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                    className="text-neutral-200 dark:text-white/10"
                  />
                  <circle
                    cx="22"
                    cy="22"
                    r={r}
                    fill="none"
                    stroke={m.color}
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray={c}
                    strokeDashoffset={offset}
                    className="transition-all duration-300"
                  />
                </svg>
                <span className="absolute text-[10px] font-semibold tabular-nums text-neutral-900 dark:text-white">
                  {Math.round(pct * 100)}%
                </span>
              </div>
              <div className="mt-1.5 text-[11px] font-medium text-neutral-800 dark:text-white">
                {m.label}
              </div>
              <div className="text-[10px] tabular-nums text-neutral-400">
                {m.val}g / {m.goal}g
              </div>
            </div>
          )
        })}
      </div>
    </VelocityWidget>
  )
}
