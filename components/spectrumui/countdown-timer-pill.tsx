"use client"

import * as React from "react"
import { Pause, Play, RotateCcw } from "lucide-react"

export interface CountdownTimerPillProps extends React.HTMLAttributes<HTMLDivElement> {
  initialSeconds?: number
}

/** Live ticking countdown timer card formatted into Days, Hours, Minutes and Seconds with pause/reset controls. */
export function CountdownTimerPill({ initialSeconds = 93784, className, ...props }: CountdownTimerPillProps) {
  const [secs, setSecs] = React.useState(initialSeconds)
  const [running, setRunning] = React.useState(true)

  React.useEffect(() => {
    if (!running) return
    const t = window.setInterval(() => setSecs((s) => (s > 0 ? s - 1 : 0)), 1000)
    return () => window.clearInterval(t)
  }, [running])

  const d = Math.floor(secs / 86400)
  const h = Math.floor((secs % 86400) / 3600)
  const m = Math.floor((secs % 3600) / 60)
  const s = secs % 60
  const parts = [
    { label: "D", val: d },
    { label: "H", val: h },
    { label: "M", val: m },
    { label: "S", val: s },
  ]

  return (
    <div
      className={[
        "inline-flex items-center gap-3 rounded-2xl border border-neutral-200 bg-white px-4 py-3 dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div className="flex items-center gap-2 font-mono">
        {parts.map((p) => (
          <div key={p.label} className="rounded-lg bg-neutral-100 px-2 py-1 text-center dark:bg-neutral-900">
            <span className="text-sm font-bold text-neutral-900 dark:text-neutral-100">
              {String(p.val).padStart(2, "0")}
            </span>
            <span className="ml-0.5 text-[10px] text-neutral-500">{p.label}</span>
          </div>
        ))}
      </div>

      <button
        type="button"
        aria-label={running ? "Pause" : "Resume"}
        onClick={() => setRunning((r) => !r)}
        className="rounded-lg border border-neutral-200 p-1.5 hover:bg-neutral-100 dark:border-neutral-800 dark:hover:bg-neutral-900"
      >
        {running ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
      </button>
      <button
        type="button"
        aria-label="Reset timer"
        onClick={() => setSecs(initialSeconds)}
        className="rounded-lg border border-neutral-200 p-1.5 hover:bg-neutral-100 dark:border-neutral-800 dark:hover:bg-neutral-900"
      >
        <RotateCcw className="size-3.5" />
      </button>
    </div>
  )
}
