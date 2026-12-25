"use client"

import * as React from "react"
import { ArrowUpRight } from "lucide-react"

const STORIES = [
  { company: "Northstar Cloud", industry: "Infrastructure", metric: "3.4x faster UI ship", quote: "Standardized 40+ product surfaces on Velocity UI in two weeks." },
  { company: "Helios AI", industry: "AI", metric: "42% less frontend code", quote: "Velocity MCP lets our agents scaffold accessible blocks directly." },
  { company: "Kinetix Pay", industry: "Fintech", metric: "99.98% uptime", quote: "Zero runtime bloat and crisp dark/light parity across checkout flows." },
]

export default function CustomerStoriesGridBlock({ variant = "Default" }: { variant?: string }) {
  const [filter, setFilter] = React.useState("All")
  const visible = STORIES.filter((s) => filter === "All" || s.industry === filter)

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 sm:p-8 text-zinc-950 dark:text-zinc-50"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold tracking-tight">Customer Stories</h2>
          <p className="text-xs text-zinc-500">How engineering teams ship production UIs with Velocity.</p>
        </div>
        <div className="flex gap-1.5">
          {["All", "Infrastructure", "AI", "Fintech"].map((ind) => (
            <button
              key={ind}
              type="button"
              onClick={() => setFilter(ind)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                filter === ind ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "border border-zinc-200 dark:border-zinc-800 text-zinc-500"
              }`}
            >
              {ind}
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        {visible.map((s) => (
          <div key={s.company} className="flex flex-col justify-between rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5">
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                <span>{s.metric}</span>
                <ArrowUpRight className="h-4 w-4 text-zinc-400" />
              </div>
              <p className="mt-3 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">“{s.quote}”</p>
            </div>
            <div className="mt-4 pt-3 border-t border-zinc-200 dark:border-zinc-800 text-xs font-semibold">
              {s.company} <span className="font-normal text-zinc-500">· {s.industry}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
