"use client"

import * as React from "react"
import { Plus, Check, X } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, useLiveClock, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

export interface ScheduleEvent {
  id: string
  title: string
  time: string
  category: "work" | "personal" | "fitness" | "design"
  done?: boolean
}

export interface ScheduleBoardProps {
  surface?: VelocityWidgetSurface
  initialEvents?: ScheduleEvent[]
  className?: string
}

const CAT_BAR: Record<ScheduleEvent["category"], string> = {
  work: "bg-sky-500",
  personal: "bg-emerald-500",
  fitness: "bg-amber-500",
  design: "bg-violet-500",
}

const DEFAULT_EVENTS: ScheduleEvent[] = [
  { id: "1", title: "Architecture Standup", time: "09:30 - 10:00 AM", category: "work", done: true },
  { id: "2", title: "Bento Grid Token Audit", time: "11:00 - 12:30 PM", category: "design" },
  { id: "3", title: "5km Tempo Run", time: "05:30 - 06:15 PM", category: "fitness" },
  { id: "4", title: "Team Dinner Prep", time: "07:30 - 08:30 PM", category: "personal" },
]

export function ScheduleBoard({ surface = "obsidian", initialEvents = DEFAULT_EVENTS, className }: ScheduleBoardProps) {
  const clock = useLiveClock()
  const [events, setEvents] = React.useState<ScheduleEvent[]>(initialEvents)
  const [filter, setFilter] = React.useState<"all" | ScheduleEvent["category"]>("all")
  const [adding, setAdding] = React.useState(false)
  const [title, setTitle] = React.useState("")
  const [time, setTime] = React.useState("03:00 - 04:00 PM")
  const [category, setCategory] = React.useState<ScheduleEvent["category"]>("work")

  const visible = filter === "all" ? events : events.filter((e) => e.category === filter)

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    setEvents((prev) => [{ id: String(Date.now()), title: title.trim(), time, category }, ...prev])
    setTitle("")
    setAdding(false)
  }

  return (
    <VelocityWidget size="lg" surface={surface} className={cn("justify-start gap-4", className)}>
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-baseline gap-2.5">
          <span className="text-4xl font-bold leading-none tracking-tight">{clock.dayNumber}</span>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-rose-500">{clock.monthLong}</div>
            <div className="text-xs text-zinc-500 dark:text-zinc-400">{clock.weekdayLong}</div>
          </div>
        </div>
        <VelocityWidgetAction onClick={() => setAdding((v) => !v)} className="h-8 gap-1 px-3 text-[11px] font-medium">
          {adding ? <X className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
          {adding ? "Close" : "Add Event"}
        </VelocityWidgetAction>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {(["all", "work", "design", "fitness", "personal"] as const).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={cn(
              "rounded-full border px-2.5 py-0.5 text-[10px] font-medium capitalize transition",
              filter === cat
                ? "border-emerald-500/60 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                : "border-black/[0.08] dark:border-white/[0.08] text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200",
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {adding && (
        <form onSubmit={handleAdd} className="grid grid-cols-2 gap-2 rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-zinc-100/70 dark:bg-white/[0.03] p-3">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Event title"
            className="col-span-2 rounded-lg border border-black/10 dark:border-white/10 bg-white dark:bg-zinc-900 px-2.5 py-1.5 text-xs outline-none focus:border-emerald-500"
          />
          <input
            value={time}
            onChange={(e) => setTime(e.target.value)}
            placeholder="Time range"
            className="rounded-lg border border-black/10 dark:border-white/10 bg-white dark:bg-zinc-900 px-2.5 py-1 text-[11px] outline-none"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as ScheduleEvent["category"])}
            className="rounded-lg border border-black/10 dark:border-white/10 bg-white dark:bg-zinc-900 px-2 py-1 text-[11px] outline-none"
          >
            <option value="work">work</option>
            <option value="design">design</option>
            <option value="fitness">fitness</option>
            <option value="personal">personal</option>
          </select>
          <button
            type="submit"
            className="col-span-2 rounded-lg bg-emerald-500 py-1.5 text-xs font-semibold text-zinc-950 hover:bg-emerald-400 transition"
          >
            Save Event
          </button>
        </form>
      )}

      <div className="flex-1 space-y-2 overflow-y-auto pr-1">
        {visible.map((ev) => (
          <button
            key={ev.id}
            type="button"
            onClick={() =>
              setEvents((prev) => prev.map((x) => (x.id === ev.id ? { ...x, done: !x.done } : x)))
            }
            className="flex w-full items-center gap-3 rounded-2xl border border-black/[0.06] dark:border-white/[0.07] bg-zinc-50/80 dark:bg-white/[0.03] px-3 py-2.5 text-left hover:border-black/15 dark:hover:border-white/15 transition"
          >
            <span className={cn("h-7 w-1 shrink-0 rounded-full", CAT_BAR[ev.category])} />
            <div className="min-w-0 flex-1">
              <div className={cn("truncate text-xs font-medium", ev.done && "line-through text-zinc-400")}>
                {ev.title}
              </div>
              <div className="text-[10px] text-zinc-500 dark:text-zinc-400">{ev.time}</div>
            </div>
            <span
              className={cn(
                "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition",
                ev.done
                  ? "border-emerald-500 bg-emerald-500 text-zinc-950"
                  : "border-zinc-300 dark:border-zinc-700",
              )}
            >
              {ev.done && <Check className="h-3 w-3 stroke-[2.5]" />}
            </span>
          </button>
        ))}
      </div>
    </VelocityWidget>
  )
}
