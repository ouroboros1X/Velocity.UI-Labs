"use client"

import * as React from "react"

const CHAPTERS = [
  { time: "00:00", label: "Intro", pct: 0 },
  { time: "01:24", label: "CLI Setup", pct: 35 },
  { time: "03:10", label: "MCP Demo", pct: 72 },
]

export function VideoChapterBar() {
  const [active, setActive] = React.useState(CHAPTERS[1])

  return (
    <div className="w-full max-w-sm space-y-2.5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-xs text-zinc-950 dark:text-zinc-50">
      <div className="flex justify-between font-mono text-[11px]">
        <span>{active.label}</span>
        <span className="text-zinc-500">{active.time}</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
        <div className="h-full bg-emerald-500 transition-all" style={{ width: `${Math.max(10, active.pct)}%` }} />
      </div>
      <div className="flex gap-1.5">
        {CHAPTERS.map((c) => (
          <button
            key={c.time}
            type="button"
            onClick={() => setActive(c)}
            className={`flex-1 rounded-lg py-1 text-[11px] ${active.time === c.time ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "border border-zinc-200 dark:border-zinc-800 text-zinc-500"}`}
          >
            {c.label}
          </button>
        ))}
      </div>
    </div>
  )
}
