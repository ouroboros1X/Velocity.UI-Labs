"use client"

import * as React from "react"
import { CheckCircle2, Circle } from "lucide-react"

const TASKS = [
  { id: "cli", title: "Initialize Velocity CLI", desc: "Run npx velocity-ui@latest init in your project." },
  { id: "theme", title: "Configure dark/light tokens", desc: "Verify CSS variables in app/globals.css." },
  { id: "mcp", title: "Connect Velocity MCP", desc: "Attach @velocity-ui-labs/mcp to your IDE assistant." },
]

export default function OnboardingChecklistEmptyBlock({ variant = "Default" }: { variant?: string }) {
  const [done, setDone] = React.useState<string[]>(["cli"])
  const toggle = (id: string) => setDone((d) => (d.includes(id) ? d.filter((x) => x !== id) : [...d, id]))
  const pct = Math.round((done.length / TASKS.length) * 100)

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-xl rounded-3xl border border-dashed border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50 space-y-4"
    >
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold">Workspace Setup</h2>
          <p className="text-xs text-zinc-500">Complete these steps before your first deployment.</p>
        </div>
        <span className="font-mono text-xs font-semibold">{pct}%</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
        <div className="h-full bg-emerald-500 transition-all" style={{ width: `${pct}%` }} />
      </div>
      <div className="space-y-2">
        {TASKS.map((t) => {
          const isDone = done.includes(t.id)
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => toggle(t.id)}
              className="flex w-full items-start gap-3 rounded-xl border border-zinc-200 dark:border-zinc-800 p-3 text-left hover:bg-zinc-50 dark:hover:bg-zinc-900 transition"
            >
              {isDone ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
              ) : (
                <Circle className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400" />
              )}
              <div>
                <div className={`text-xs font-semibold ${isDone ? "line-through text-zinc-400" : ""}`}>{t.title}</div>
                <div className="text-[11px] text-zinc-500">{t.desc}</div>
              </div>
            </button>
          )
        })}
      </div>
    </section>
  )
}
