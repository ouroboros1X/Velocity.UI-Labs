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

export interface AnimatedListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  items: AnimatedListItem[]
  intervalMs?: number
  maxVisible?: number
  autoPlay?: boolean
  showControls?: boolean
  selectionMode?: boolean
  selectedIndex?: number
  onSelect?: (item: AnimatedListItem, index: number) => void
  listLabel?: string
}

/** Staggered live notification/activity queue that sequentially reveals items with spring entry transitions and queue controls. */
export function AnimatedList({
  items,
  intervalMs = 1300,
  maxVisible = 4,
  autoPlay = true,
  showControls = true,
  selectionMode = false,
  selectedIndex,
  onSelect,
  listLabel = "Animated items",
  className,
  ...props
}: AnimatedListProps) {
  const [cursor, setCursor] = React.useState(1)
  const [playing, setPlaying] = React.useState(autoPlay)
  const [activeIndex, setActiveIndex] = React.useState(0)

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
  const currentSelection = visible.length ? Math.max(0, Math.min(selectedIndex ?? activeIndex, visible.length - 1)) : 0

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

      <div
        className="relative space-y-2"
        role={selectionMode ? "listbox" : undefined}
        aria-label={selectionMode ? listLabel : undefined}
        onKeyDown={selectionMode ? (event) => {
          const index = Number((event.target as HTMLElement).dataset.index)
          if (!Number.isInteger(index)) return
          let next = index
          if (event.key === "ArrowDown") next = Math.min(visible.length - 1, index + 1)
          else if (event.key === "ArrowUp") next = Math.max(0, index - 1)
          else if (event.key === "Home") next = 0
          else if (event.key === "End") next = visible.length - 1
          else if (event.key === "Enter" || event.key === " ") {
            event.preventDefault()
            if (visible[index]) onSelect?.(visible[index], index)
            return
          } else return
          event.preventDefault()
          setActiveIndex(next)
          onSelect?.(visible[next], next)
          requestAnimationFrame(() => (event.currentTarget as HTMLElement).querySelector<HTMLElement>(`[data-index="${next}"]`)?.focus())
        } : undefined}
      >
        {visible.map((item, idx) => (
          <div
            key={`${item.id}-${item.seq}`}
            id={`animated-list-option-${item.seq}`}
            role={selectionMode ? "option" : undefined}
            aria-selected={selectionMode ? currentSelection === idx : undefined}
            tabIndex={selectionMode ? (currentSelection === idx ? 0 : -1) : undefined}
            data-index={selectionMode ? idx : undefined}
            onClick={selectionMode ? () => { setActiveIndex(idx); onSelect?.(item, idx) } : undefined}
            className={`flex items-start gap-3 rounded-xl border p-3 transition-all duration-300 dark:border-neutral-800 ${selectionMode && currentSelection === idx ? "border-sky-500/70 bg-sky-50 ring-1 ring-sky-500/30 dark:bg-sky-950/40" : "border-neutral-200/80 bg-neutral-50/70 dark:bg-neutral-900/70"} ${selectionMode ? "cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500" : ""}`}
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
