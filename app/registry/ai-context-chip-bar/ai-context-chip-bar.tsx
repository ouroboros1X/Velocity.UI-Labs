"use client"

import * as React from "react"
import { BookOpen, Cpu, FileCode } from "lucide-react"

const CONTEXTS = [
  { id: "catalog", label: "catalog.ts", icon: FileCode },
  { id: "docs", label: "Velocity Docs", icon: BookOpen },
  { id: "mcp", label: "Velocity MCP", icon: Cpu },
]

export function AiContextChipBar() {
  const [attached, setAttached] = React.useState<string[]>(["catalog", "mcp"])

  const toggle = (id: string) =>
    setAttached((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))

  return (
    <div className="w-full max-w-md rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-zinc-950 dark:text-zinc-50 space-y-2.5">
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-zinc-500">Attached Context</span>
        <span className="font-mono text-[11px] text-emerald-500">{attached.length} active</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {CONTEXTS.map((c) => {
          const Icon = c.icon
          const on = attached.includes(c.id)
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => toggle(c.id)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition ${
                on
                  ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                  : "border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {c.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
