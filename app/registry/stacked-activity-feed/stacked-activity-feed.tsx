"use client"

import * as React from "react"
import { GitCommitHorizontal, ShieldAlert } from "lucide-react"

const EVENTS = [
  { id: 1, type: "Deploys", title: "Deployed velocity-ui v2.4.1 to production", time: "2m ago" },
  { id: 2, type: "Security", title: "Rotated edge signing key in us-east-1", time: "18m ago" },
  { id: 3, type: "Deploys", title: "Built 1,300+ registry bundles cleanly", time: "1h ago" },
]

export function StackedActivityFeed() {
  const [filter, setFilter] = React.useState<"All" | "Deploys" | "Security">("All")
  const visible = EVENTS.filter((e) => filter === "All" || e.type === filter)

  return (
    <div className="w-full max-w-md rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-zinc-950 dark:text-zinc-50 space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold">Workspace Activity</span>
        <div className="flex gap-1">
          {(["All", "Deploys", "Security"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setFilter(t)}
              className={`rounded-md px-2 py-0.5 text-[11px] font-medium transition ${
                filter === t
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                  : "text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      <ul className="divide-y divide-zinc-200 dark:divide-zinc-800">
        {visible.map((ev) => (
          <li key={ev.id} className="flex items-start justify-between gap-3 py-2.5">
            <div className="flex items-start gap-2.5">
              <span className="mt-0.5 rounded-full bg-zinc-100 dark:bg-zinc-900 p-1.5">
                {ev.type === "Security" ? (
                  <ShieldAlert className="h-3.5 w-3.5 text-amber-500" />
                ) : (
                  <GitCommitHorizontal className="h-3.5 w-3.5 text-emerald-500" />
                )}
              </span>
              <span className="text-xs font-medium">{ev.title}</span>
            </div>
            <span className="shrink-0 text-[11px] text-zinc-500">{ev.time}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
