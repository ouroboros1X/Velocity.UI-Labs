"use client"

import * as React from "react"

const EVENTS = [
  { id: "1", title: "Production build verified", detail: "1,400+ registry assets compiled", status: "done", time: "1m ago" },
  { id: "2", title: "Edge propagation", detail: "Synced across 32 global POPs", status: "done", time: "4m ago" },
  { id: "3", title: "Canary health check", detail: "p95 latency 18ms · 0 errors", status: "active", time: "now" },
]

export function StatusTimelineRail() {
  const [openId, setOpenId] = React.useState("3")

  return (
    <div className="w-full max-w-sm rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-zinc-950 dark:text-zinc-50">
      <ol className="relative space-y-3 border-l border-zinc-200 dark:border-zinc-800 pl-4">
        {EVENTS.map((ev) => (
          <li key={ev.id} className="relative">
            <span className={`absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-white dark:border-zinc-950 ${ev.status === "active" ? "bg-emerald-500 animate-pulse" : "bg-zinc-400"}`} />
            <button type="button" onClick={() => setOpenId(ev.id)} className="flex w-full items-center justify-between text-left text-xs">
              <span className="font-semibold">{ev.title}</span>
              <span className="font-mono text-[10px] text-zinc-500">{ev.time}</span>
            </button>
            {openId === ev.id && <p className="mt-1 text-[11px] text-zinc-500">{ev.detail}</p>}
          </li>
        ))}
      </ol>
    </div>
  )
}
