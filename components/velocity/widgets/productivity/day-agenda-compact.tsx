"use client"

import * as React from "react"
import { Plus, Video, Check } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, useLiveClock, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

export interface AgendaItem {
  id: string
  time: string
  title: string
  accent: "blue" | "emerald" | "amber" | "violet"
}

export interface DayAgendaCompactProps {
  surface?: VelocityWidgetSurface
  items?: AgendaItem[]
  className?: string
}

const ACCENT: Record<AgendaItem["accent"], string> = {
  blue: "bg-sky-500",
  emerald: "bg-emerald-500",
  amber: "bg-amber-500",
  violet: "bg-violet-500",
}

const DEFAULT_ITEMS: AgendaItem[] = [
  { id: "1", time: "7:00 - 8:30 AM", title: "Morning Run", accent: "emerald" },
  { id: "2", time: "11:00 - 1:00 PM", title: "Design Review", accent: "blue" },
  { id: "3", time: "6:00 PM", title: "Velocity Launch", accent: "violet" },
]

export function DayAgendaCompact({ surface = "obsidian", items = DEFAULT_ITEMS, className }: DayAgendaCompactProps) {
  const clock = useLiveClock()
  const [agenda, setAgenda] = React.useState<AgendaItem[]>(items)
  const [adding, setAdding] = React.useState(false)
  const [draft, setDraft] = React.useState("")
  const [joined, setJoined] = React.useState(false)

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault()
    if (!draft.trim()) return
    setAgenda((prev) => [{ id: String(Date.now()), time: "Next", title: draft.trim(), accent: "amber" }, ...prev.slice(0, 2)])
    setDraft("")
    setAdding(false)
  }

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-start justify-between">
        <div className="flex items-baseline gap-1.5">
          <span className="text-2xl font-bold leading-none tracking-tight">{clock.dayNumber}</span>
          <div className="flex flex-col leading-none">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-rose-500">{clock.monthShort}</span>
            <span className="text-[10px] text-zinc-500 dark:text-zinc-400">{clock.weekdayShort}</span>
          </div>
        </div>
        <VelocityWidgetAction
          aria-label="Quick add event"
          onClick={() => setAdding((v) => !v)}
          className="h-6 w-6"
        >
          <Plus className={cn("h-3.5 w-3.5 transition-transform", adding && "rotate-45")} />
        </VelocityWidgetAction>
      </div>

      {adding ? (
        <form onSubmit={handleAdd} className="my-auto flex flex-col gap-1.5">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Event title…"
            className="w-full rounded-lg border border-black/10 dark:border-white/10 bg-zinc-100 dark:bg-white/5 px-2 py-1 text-[11px] outline-none focus:border-emerald-500"
          />
          <button
            type="submit"
            className="rounded-lg bg-emerald-500 px-2 py-1 text-[10px] font-semibold text-zinc-950 hover:bg-emerald-400 transition"
          >
            Add to Today
          </button>
        </form>
      ) : (
        <div className="my-auto space-y-1.5">
          {agenda.slice(0, 3).map((item) => (
            <div key={item.id} className="flex items-center gap-2">
              <span className={cn("h-5 w-0.5 shrink-0 rounded-full", ACCENT[item.accent])} />
              <div className="min-w-0">
                <div className="truncate text-[11px] font-medium leading-tight">{item.title}</div>
                <div className="truncate text-[9px] text-zinc-500 dark:text-zinc-400">{item.time}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between pt-0.5">
        <span className="text-[10px] text-zinc-500 dark:text-zinc-400">{joined ? "In Call · 00:12" : "3 events"}</span>
        <VelocityWidgetAction
          aria-label={joined ? "Leave call" : "Join call"}
          onClick={() => setJoined((v) => !v)}
          className={cn(
            "h-7 w-7",
            joined && "border-emerald-500/50 bg-emerald-500/15 text-emerald-500 ring-2 ring-emerald-500/30",
          )}
        >
          {joined ? <Check className="h-3.5 w-3.5" /> : <Video className="h-3.5 w-3.5" />}
        </VelocityWidgetAction>
      </div>
    </VelocityWidget>
  )
}
