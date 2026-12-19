"use client"

import * as React from "react"
import { Pause, Play, Plus } from "lucide-react"

export interface AnimatedListItem {
  id: string
  title: string
  description: string
  time: string
  badge?: string
  color?: string
}

export interface AnimatedListProps extends React.HTMLAttributes<HTMLDivElement> {
  items: AnimatedListItem[]
  intervalMs?: number
  maxVisible?: number
  autoPlay?: boolean
  showControls?: boolean
}

/** Staggered live notification/activity queue that sequentially reveals items with spring entry transitions and queue controls. */
export function AnimatedList({
  items,
  intervalMs = 1300,
  maxVisible = 4,
  autoPlay = true,
  showControls = true,
  className,
  ...props
}: AnimatedListProps) {
  const [cursor, setCursor] = React.useState(1)
  const [playing, setPlaying] = React.useState(autoPlay)

  React.useEffect(() => {
    if (!playing || items.length === 0) return
    const timer = window.setInterval(() => {
      setCursor((c) => c + 1)
    }, intervalMs)
    return () => window.clearInterval(timer)
  }, [playing, items.length, intervalMs])

  const visible = React.useMemo(() => {
    if (items.length === 0) return []
    const count = Math.min(maxVisible, cursor)
    const out: (AnimatedListItem & { seq: number })[] = []
    for (let i = 0; i < count; i++) {
      const seq = cursor - i
      const src = items[(seq - 1) % items.length]
      out.push({ ...src, seq })
    }
    return out
  }, [items, cursor, maxVisible])

  return (
    <div
      className={[
        "w-full max-w-md space-y-2.5 rounded-2xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {showControls ? (
        <div className="flex items-center justify-between pb-1">
          <span className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">
            Live Stream ({cursor})
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="inline-flex items-center gap-1 rounded-md border border-neutral-200 px-2 py-1 text-[11px] font-medium text-neutral-700 hover:bg-neutral-100 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-900"
            >
              {playing ? <Pause className="size-3" /> : <Play className="size-3" />}
              {playing ? "Pause" : "Resume"}
            </button>
            <button
              type="button"
              onClick={() => setCursor((c) => c + 1)}
              className="inline-flex items-center gap-1 rounded-md border border-neutral-200 px-2 py-1 text-[11px] font-medium text-neutral-700 hover:bg-neutral-100 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-900"
            >
              <Plus className="size-3" />
              Push
            </button>
          </div>
        </div>
      ) : null}

      <div className="space-y-2">
        {visible.map((item, idx) => (
          <div
            key={`${item.id}-${item.seq}`}
            className="flex items-start gap-3 rounded-xl border border-neutral-200/80 bg-neutral-50/70 p-3 transition-all duration-300 dark:border-neutral-800 dark:bg-neutral-900/70"
            style={{
              opacity: Math.max(0.45, 1 - idx * 0.16),
              transform: `scale(${1 - idx * 0.02})`,
            }}
          >
            <span
              className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg text-[11px] font-bold text-white"
              style={{ backgroundColor: item.color || "#0ea5e9" }}
            >
              {item.badge || item.title.slice(0, 1).toUpperCase()}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="truncate text-xs font-semibold text-neutral-900 dark:text-neutral-100">
                  {item.title}
                </p>
                <span className="shrink-0 text-[10px] text-neutral-500">{item.time}</span>
              </div>
              <p className="mt-0.5 truncate text-[11px] text-neutral-600 dark:text-neutral-400">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
