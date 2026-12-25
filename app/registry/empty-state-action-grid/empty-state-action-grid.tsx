"use client"

import * as React from "react"
import { Box, FileCode2, Sparkles } from "lucide-react"

const TEMPLATES = [
  { id: "dash", title: "Analytics Dashboard", desc: "KPIs, charts, and tables", icon: Box },
  { id: "ai", title: "AI Agent Workspace", desc: "Prompt bar and tool traces", icon: Sparkles },
  { id: "docs", title: "Docs Portal", desc: "Sidebar and live previews", icon: FileCode2 },
]

export function EmptyStateActionGrid() {
  const [selected, setSelected] = React.useState<string | null>(null)

  return (
    <div className="w-full max-w-lg rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 p-5 text-zinc-950 dark:text-zinc-50 space-y-4">
      <div className="text-center">
        <h3 className="text-sm font-semibold">No active projects yet</h3>
        <p className="text-xs text-zinc-500">Pick a Velocity starter template to scaffold your workspace.</p>
      </div>
      <div className="grid gap-2.5 sm:grid-cols-3">
        {TEMPLATES.map((t) => {
          const Icon = t.icon
          const active = selected === t.id
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setSelected(t.id)}
              className={`rounded-xl border p-3 text-left transition ${
                active
                  ? "border-emerald-500 bg-emerald-500/5"
                  : "border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900"
              }`}
            >
              <Icon className="h-4 w-4 text-emerald-500 mb-2" />
              <div className="text-xs font-semibold">{t.title}</div>
              <div className="text-[11px] text-zinc-500">{t.desc}</div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
