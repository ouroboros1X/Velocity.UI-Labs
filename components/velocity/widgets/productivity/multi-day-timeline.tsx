"use client"

import * as React from "react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

export interface TimelineEntry {
  id: string
  day: "TODAY" | "TOMORROW"
  title: string
  location: string
  start: string
  end: string
  accent: string
}

export interface MultiDayTimelineProps {
  surface?: VelocityWidgetSurface
  entries?: TimelineEntry[]
  className?: string
}

const DEFAULT_TIMELINE: TimelineEntry[] = [
  { id: "1", day: "TODAY", title: "Velocity Core Planning", location: "Velocity HQ", start: "10:00", end: "11:00", accent: "bg-sky-500" },
  { id: "2", day: "TODAY", title: "Widget Tokens Review", location: "Studio B", start: "14:00", end: "15:15", accent: "bg-emerald-500" },
  { id: "3", day: "TODAY", title: "Infra Canary Release", location: "Remote", start: "17:00", end: "17:30", accent: "bg-violet-500" },
  { id: "4", day: "TOMORROW", title: "Design Systems Office Hours", location: "Velocity HQ", start: "09:30", end: "10:30", accent: "bg-amber-500" },
  { id: "5", day: "TOMORROW", title: "MCP Client Benchmarks", location: "Remote", start: "13:00", end: "14:00", accent: "bg-rose-500" },
]

export function MultiDayTimeline({ surface = "obsidian", entries = DEFAULT_TIMELINE, className }: MultiDayTimelineProps) {
  const [dayFilter, setDayFilter] = React.useState<"ALL" | "TODAY" | "TOMORROW">("ALL")
  const [selectedId, setSelectedId] = React.useState<string>("1")

  const groups: ("TODAY" | "TOMORROW")[] = dayFilter === "ALL" ? ["TODAY", "TOMORROW"] : [dayFilter]

  return (
    <VelocityWidget size="lg" surface={surface} className={cn("justify-start gap-4", className)}>
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold tracking-tight">Timeline</h3>
          <p className="text-[11px] text-zinc-500 dark:text-zinc-400">Chronological upcoming blocks</p>
        </div>
        <div className="flex rounded-full border border-black/[0.08] dark:border-white/[0.08] p-0.5 text-[10px]">
          {(["ALL", "TODAY", "TOMORROW"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setDayFilter(tab)}
              className={cn(
                "rounded-full px-2.5 py-0.5 font-medium transition",
                dayFilter === tab
                  ? "bg-sky-500/15 text-sky-600 dark:text-sky-400"
                  : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200",
              )}
            >
              {tab === "ALL" ? "All" : tab === "TODAY" ? "Today" : "Tomorrow"}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto pr-1">
        {groups.map((grp) => {
          const rows = entries.filter((e) => e.day === grp)
          return (
            <div key={grp} className="space-y-2">
              <div className="text-[10px] font-bold tracking-widest text-sky-500">{grp}</div>
              <div className="space-y-1.5">
                {rows.map((row) => (
                  <button
                    key={row.id}
                    type="button"
                    onClick={() => setSelectedId(row.id)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-2xl border px-3 py-2 text-left transition",
                      selectedId === row.id
                        ? "border-sky-500/40 bg-sky-500/10"
                        : "border-black/[0.06] dark:border-white/[0.07] bg-zinc-50/70 dark:bg-white/[0.03]",
                    )}
                  >
                    <span className={cn("h-7 w-1 shrink-0 rounded-full", row.accent)} />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-xs font-semibold">{row.title}</div>
                      <div className="truncate text-[10px] text-zinc-500 dark:text-zinc-400">{row.location}</div>
                    </div>
                    <div className="text-right font-mono text-[10px]">
                      <div className="font-semibold">{row.start}</div>
                      <div className="text-zinc-400">{row.end}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </VelocityWidget>
  )
}
