"use client"

import * as React from "react"
import { Check, Play } from "lucide-react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const INITIAL_MODS = [
  { id: "graphs", name: "Graphs & Shortest Path", done: true },
  { id: "dp", name: "Dynamic Programming", done: true },
  { id: "conc", name: "Concurrency & Locks", done: false },
]

export interface CourseProgressTrackerProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function CourseProgressTracker({ surface = "obsidian", className }: CourseProgressTrackerProps) {
  const [mods, setMods] = React.useState(INITIAL_MODS)
  const doneCount = mods.filter((m) => m.done).length
  const pct = Math.round((doneCount / mods.length) * 100)

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-bold">Algorithms Track</span>
          <span className="ml-2 font-mono text-[10px] text-emerald-500 font-semibold">{pct}%</span>
        </div>
        <button
          type="button"
          onClick={() => setMods((prev) => prev.map((m) => ({ ...m, done: true })))}
          className="inline-flex items-center gap-1 rounded-full bg-emerald-500 px-3 py-1 text-[10px] font-semibold text-zinc-950 hover:bg-emerald-400"
        >
          <Play className="h-2.5 w-2.5 fill-current" />
          Resume Lesson
        </button>
      </div>

      <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-white/[0.08]">
        <div className="h-full rounded-full bg-emerald-500 transition-all duration-300" style={{ width: `${pct}%` }} />
      </div>

      <div className="my-auto space-y-1">
        {mods.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMods((prev) => prev.map((x) => (x.id === m.id ? { ...x, done: !x.done } : x)))}
            className="flex w-full items-center gap-2 rounded-xl px-2 py-1 text-left text-xs hover:bg-zinc-100 dark:hover:bg-white/[0.04]"
          >
            <span
              className={cn(
                "flex h-4 w-4 items-center justify-center rounded-md border",
                m.done ? "border-emerald-500 bg-emerald-500 text-zinc-950" : "border-zinc-400/50",
              )}
            >
              {m.done && <Check className="h-2.5 w-2.5 stroke-[3]" />}
            </span>
            <span className={cn("truncate", m.done && "line-through text-zinc-400")}>{m.name}</span>
          </button>
        ))}
      </div>
    </VelocityWidget>
  )
}
