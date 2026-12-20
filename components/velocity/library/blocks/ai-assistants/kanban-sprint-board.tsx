"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight, Plus } from "lucide-react"

export type KanbanSprintBoardVariant = "ThreeColumn" | "Compact"

export interface KanbanSprintBoardProps {
  variant?: KanbanSprintBoardVariant
  className?: string
}

type ColId = "backlog" | "progress" | "done"

interface Task {
  id: string
  title: string
  tag: string
  col: ColId
}

const INITIAL: Task[] = [
  { id: "1", title: "Audit registry schemas", tag: "Core", col: "backlog" },
  { id: "2", title: "Add Globe3D arcs", tag: "Canvas", col: "progress" },
  { id: "3", title: "Verify MCP smoke suite", tag: "CI", col: "done" },
]

/** Interactive 3-column sprint Kanban board supporting moving cards across columns and quick task creation. */
export function KanbanSprintBoard({ variant = "ThreeColumn", className }: KanbanSprintBoardProps) {
  const [tasks, setTasks] = React.useState<Task[]>(INITIAL)
  const [draft, setDraft] = React.useState("")

  const move = (id: string, dir: -1 | 1) => {
    const order: ColId[] = ["backlog", "progress", "done"]
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t
        const nextIdx = Math.max(0, Math.min(2, order.indexOf(t.col) + dir))
        return { ...t, col: order[nextIdx] }
      })
    )
  }

  const addTask = (e: React.FormEvent) => {
    e.preventDefault()
    if (!draft.trim()) return
    setTasks((prev) => [...prev, { id: String(Date.now()), title: draft.trim(), tag: "New", col: "backlog" }])
    setDraft("")
  }

  const cols: { id: ColId; label: string }[] = [
    { id: "backlog", label: "Backlog" },
    { id: "progress", label: "In Progress" },
    { id: "done", label: "Done" },
  ]

  return (
    <section className={["w-full space-y-3", className].filter(Boolean).join(" ")}>
      {variant === "ThreeColumn" ? (
        <form onSubmit={addTask} className="flex gap-2">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Add sprint task..."
            className="flex-1 rounded-xl border border-neutral-200 bg-white px-3 py-2 text-xs outline-none dark:border-neutral-800 dark:bg-neutral-950"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1 rounded-xl bg-neutral-900 px-3.5 py-2 text-xs font-semibold text-white dark:bg-neutral-100 dark:text-neutral-900"
          >
            <Plus className="size-3.5" />
            Add
          </button>
        </form>
      ) : null}

      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {cols.map((col) => {
          const list = tasks.filter((t) => t.col === col.id)
          return (
            <div key={col.id} className="rounded-2xl border border-neutral-200 bg-neutral-50/70 p-3 dark:border-neutral-800 dark:bg-neutral-900/40">
              <div className="mb-2.5 flex items-center justify-between text-xs font-semibold">
                <span>{col.label}</span>
                <span className="rounded-full bg-neutral-200 px-2 py-0.5 font-mono text-[10px] dark:bg-neutral-800">
                  {list.length}
                </span>
              </div>
              <div className="space-y-2">
                {list.map((t) => (
                  <div key={t.id} className="rounded-xl border border-neutral-200 bg-white p-3 shadow-xs dark:border-neutral-800 dark:bg-neutral-950">
                    <span className="rounded bg-sky-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-sky-600 dark:text-sky-300">
                      {t.tag}
                    </span>
                    <p className="mt-1.5 text-xs font-medium text-neutral-900 dark:text-neutral-100">{t.title}</p>
                    <div className="mt-2 flex justify-end gap-1">
                      <button
                        type="button"
                        disabled={col.id === "backlog"}
                        onClick={() => move(t.id, -1)}
                        className="rounded border border-neutral-200 p-1 text-neutral-500 hover:bg-neutral-100 disabled:opacity-30 dark:border-neutral-800 dark:hover:bg-neutral-900"
                      >
                        <ChevronLeft className="size-3" />
                      </button>
                      <button
                        type="button"
                        disabled={col.id === "done"}
                        onClick={() => move(t.id, 1)}
                        className="rounded border border-neutral-200 p-1 text-neutral-500 hover:bg-neutral-100 disabled:opacity-30 dark:border-neutral-800 dark:hover:bg-neutral-900"
                      >
                        <ChevronRight className="size-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
