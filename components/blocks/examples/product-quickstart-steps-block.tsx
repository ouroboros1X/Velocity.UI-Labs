"use client"

import * as React from "react"
import { Check, Terminal } from "lucide-react"

const TASKS = [
  { id: "t1", label: "Install velocity-ui-labs package" },
  { id: "t2", label: "Connect Velocity MCP server" },
  { id: "t3", label: "Publish first production block" },
]

export default function ProductQuickstartStepsBlock({ variant = "Default" }: { variant?: string }) {
  const [done, setDone] = React.useState<string[]>(["t1"])

  const toggle = (id: string) => {
    setDone((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  const pct = Math.round((done.length / TASKS.length) * 100)

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-2xl rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50"
    >
      <div className="flex items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-2 text-sm font-bold">
          <Terminal className="w-4 h-4 text-emerald-500" />
          Workspace Quickstart
        </div>
        <span className="font-mono text-xs text-zinc-500">{pct}% complete</span>
      </div>
      <div className="h-2 w-full rounded-full bg-zinc-100 dark:bg-zinc-900 overflow-hidden mb-4">
        <div className="h-full bg-emerald-500 transition-all" style={{ width: `${pct}%` }} />
      </div>
      <div className="space-y-2">
        {TASKS.map((task) => {
          const checked = done.includes(task.id)
          return (
            <button
              key={task.id}
              type="button"
              onClick={() => toggle(task.id)}
              className="flex w-full items-center gap-3 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3.5 py-2.5 text-left text-xs hover:bg-zinc-50 dark:hover:bg-zinc-900"
            >
              <span
                className={`flex h-4 w-4 items-center justify-center rounded border ${
                  checked ? "border-emerald-500 bg-emerald-500 text-white" : "border-zinc-400"
                }`}
              >
                {checked && <Check className="w-3 h-3" />}
              </span>
              <span className={checked ? "line-through text-zinc-500" : "font-medium"}>{task.label}</span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
