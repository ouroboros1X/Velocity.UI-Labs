"use client"

import * as React from "react"
import { Clock } from "lucide-react"

function formatMinutes(mins: number) {
  const h = Math.floor(mins / 60)
  const m = mins % 60
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`
}

export function TimeRangeScrubber() {
  const [start, setStart] = React.useState(540) // 09:00
  const [end, setEnd] = React.useState(1020) // 17:00

  return (
    <div className="w-full max-w-sm rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-zinc-950 dark:text-zinc-50 space-y-3">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-400">
          <Clock className="h-3.5 w-3.5" />
          Deployment Window
        </span>
        <span className="font-mono text-xs font-semibold tabular-nums">
          {formatMinutes(start)} – {formatMinutes(end)}
        </span>
      </div>
      <div className="space-y-2">
        <input
          type="range"
          min={0}
          max={1425}
          step={15}
          value={start}
          aria-label="Start time"
          onChange={(e) => setStart(Math.min(Number(e.target.value), end - 30))}
          className="w-full accent-zinc-900 dark:accent-zinc-100"
        />
        <input
          type="range"
          min={30}
          max={1440}
          step={15}
          value={end}
          aria-label="End time"
          onChange={(e) => setEnd(Math.max(Number(e.target.value), start + 30))}
          className="w-full accent-zinc-900 dark:accent-zinc-100"
        />
      </div>
      <div className="flex gap-1.5">
        {[
          { label: "Business", s: 540, e: 1020 },
          { label: "Off-Peak", s: 120, e: 360 },
          { label: "All Day", s: 0, e: 1440 },
        ].map((preset) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => {
              setStart(preset.s)
              setEnd(preset.e)
            }}
            className="flex-1 rounded-lg border border-zinc-200 dark:border-zinc-800 py-1 text-[11px] font-medium hover:bg-zinc-100 dark:hover:bg-zinc-900 transition"
          >
            {preset.label}
          </button>
        ))}
      </div>
    </div>
  )
}
