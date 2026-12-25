"use client"

import * as React from "react"
import { Check, Plus } from "lucide-react"
import { VelocityWidget, VelocityWidgetBadge, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

export interface TaskRow {
  id: string
  label: string
  done: boolean
}

export interface TaskChecklistProps {
  size?: "md" | "lg"
  surface?: VelocityWidgetSurface
  initialTasks?: TaskRow[]
  className?: string
}

const DEFAULT_TASKS: TaskRow[] = [
  { id: "1", label: "Audit widget token contrast", done: true },
  { id: "2", label: "Ship MCP discovery index", done: true },
  { id: "3", label: "Record Bento demo clips", done: false },
  { id: "4", label: "Publish velocity-ui-labs@next", done: false },
]

export function TaskChecklist({
  size = "md",
  surface = "obsidian",
  initialTasks = DEFAULT_TASKS,
  className,
}: TaskChecklistProps) {
  const [tasks, setTasks] = React.useState<TaskRow[]>(initialTasks)
  const [draft, setDraft] = React.useState("")

  const doneCount = tasks.filter((t) => t.done).length
  const pct = tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0

  const addTask = (e: React.FormEvent) => {
    e.preventDefault()
    if (!draft.trim()) return
    setTasks((prev) => [...prev, { id: String(Date.now()), label: draft.trim(), done: false }])
    setDraft("")
  }

  return (
    <VelocityWidget size={size} surface={surface} className={cn("justify-between gap-2.5", className)}>
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold">Today&apos;s Checklist</span>
          <VelocityWidgetBadge>
            {doneCount}/{tasks.length} done
          </VelocityWidgetBadge>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-white/[0.08]">
          <div className="h-full rounded-full bg-emerald-500 transition-all duration-300" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div className="flex-1 space-y-1 overflow-y-auto pr-1">
        {tasks.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTasks((prev) => prev.map((x) => (x.id === t.id ? { ...x, done: !x.done } : x)))}
            className="flex w-full items-center gap-2.5 rounded-xl px-2 py-1 text-left text-xs hover:bg-zinc-100 dark:hover:bg-white/[0.04] transition"
          >
            <span
              className={cn(
                "flex h-4 w-4 shrink-0 items-center justify-center rounded-md border transition",
                t.done ? "border-emerald-500 bg-emerald-500 text-zinc-950" : "border-zinc-300 dark:border-zinc-700",
              )}
            >
              {t.done && <Check className="h-2.5 w-2.5 stroke-[3]" />}
            </span>
            <span className={cn("truncate transition", t.done && "line-through text-zinc-400 dark:text-zinc-500")}>
              {t.label}
            </span>
          </button>
        ))}
      </div>

      <form onSubmit={addTask} className="flex items-center gap-1.5">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="+ Add task..."
          className="h-7 flex-1 rounded-full border border-black/[0.08] dark:border-white/[0.1] bg-zinc-100/80 dark:bg-white/[0.04] px-3 text-[11px] outline-none focus:border-emerald-500"
        />
        <button
          type="submit"
          aria-label="Add task"
          className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 text-zinc-950 hover:bg-emerald-400 transition"
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
      </form>
    </VelocityWidget>
  )
}
