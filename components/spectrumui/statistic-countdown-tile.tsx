"use client"

import * as React from "react"
import { Pause, Play, RotateCcw } from "lucide-react"

export interface StatisticCountdownTileProps {
  initialSeconds?: number
  label?: string
  className?: string
}

export function StatisticCountdownTile({
  initialSeconds = 5420,
  label = "Next Release Window",
  className = "",
}: StatisticCountdownTileProps) {
  const [seconds, setSeconds] = React.useState(initialSeconds)
  const [running, setRunning] = React.useState(true)

  React.useEffect(() => {
    if (!running || seconds <= 0) return
    const id = setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000)
    return () => clearInterval(id)
  }, [running, seconds])

  const hrs = String(Math.floor(seconds / 3600)).padStart(2, "0")
  const mins = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0")
  const secs = String(seconds % 60).padStart(2, "0")

  return (
    <div className={`inline-flex items-center gap-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-3 shadow-sm ${className}`}>
      <div>
        <div className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">{label}</div>
        <div className="font-mono text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 tabular-nums">
          {hrs}:{mins}:{secs}
        </div>
      </div>
      <div className="flex items-center gap-1">
        <button
          type="button"
          aria-label={running ? "Pause countdown" : "Resume countdown"}
          onClick={() => setRunning((r) => !r)}
          className="rounded-lg border border-zinc-200 dark:border-zinc-800 p-1.5 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
        >
          {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
        </button>
        <button
          type="button"
          aria-label="Reset countdown"
          onClick={() => setSeconds(initialSeconds)}
          className="rounded-lg border border-zinc-200 dark:border-zinc-800 p-1.5 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  )
}
