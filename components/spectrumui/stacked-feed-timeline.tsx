"use client"

import * as React from "react"

export interface FeedEvent {
  actor: string
  action: string
  time: string
}

export interface StackedFeedTimelineProps {
  events?: FeedEvent[]
  className?: string
}

const DEFAULT_EVENTS: FeedEvent[] = [
  { actor: "Vinayak", action: "published Batch 12 blocks", time: "2m ago" },
  { actor: "MCP Server", action: "indexed 1,187 entries", time: "5m ago" },
  { actor: "CI Runner", action: "verified typecheck & docs", time: "9m ago" },
]

export function StackedFeedTimeline({
  events = DEFAULT_EVENTS,
  className = "",
}: StackedFeedTimelineProps) {
  return (
    <ul className={`w-full max-w-sm space-y-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 shadow-sm ${className}`}>
      {events.map((ev, i) => (
        <li key={i} className="flex items-start justify-between gap-3 text-xs">
          <div className="flex items-start gap-2.5">
            <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
            <div>
              <span className="font-semibold text-zinc-900 dark:text-zinc-100">{ev.actor}</span>{" "}
              <span className="text-zinc-600 dark:text-zinc-400">{ev.action}</span>
            </div>
          </div>
          <span className="shrink-0 font-mono text-[11px] text-zinc-400">{ev.time}</span>
        </li>
      ))}
    </ul>
  )
}
