"use client"

import * as React from "react"
import { Pause, Play, RotateCcw } from "lucide-react"

export function CircularCountdownRing({ duration = 30 }: { duration?: number }) {
  const [remaining, setRemaining] = React.useState(duration)
  const [running, setRunning] = React.useState(false)

  React.useEffect(() => {
    if (!running || remaining <= 0) return
    const t = setTimeout(() => setRemaining((r) => Math.max(0, r - 1)), 1000)
    return () => clearTimeout(t)
  }, [running, remaining])

  const radius = 38
  const circumference = 2 * Math.PI * radius
  const progress = remaining / duration
  const dashOffset = circumference * (1 - progress)

  return (
    <div className="flex w-full max-w-xs flex-col items-center gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 text-zinc-950 dark:text-zinc-50">
      <div className="relative flex h-24 w-24 items-center justify-center">
        <svg className="h-24 w-24 -rotate-90" viewBox="0 0 96 96">
          <circle cx="48" cy="48" r={radius} fill="none" stroke="currentColor" strokeWidth="6" className="text-zinc-200 dark:text-zinc-800" />
          <circle
            cx="48"
            cy="48"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            className={`transition-all duration-300 ${remaining <= 5 ? "text-rose-500" : "text-emerald-500"}`}
          />
        </svg>
        <span className="absolute font-mono text-lg font-bold tabular-nums">{remaining}s</span>
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setRunning((r) => !r)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 dark:bg-zinc-100 px-3 py-1.5 text-xs font-medium text-white dark:text-zinc-900"
        >
          {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          {running ? "Pause" : "Start"}
        </button>
        <button
          type="button"
          aria-label="Reset countdown"
          onClick={() => {
            setRunning(false)
            setRemaining(duration)
          }}
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  )
}
