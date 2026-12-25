"use client"

import * as React from "react"
import { Plus, X } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, useCalendarGrid, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
const PRESET_EVENTS = [
  { title: "Velocity Design Sync", time: "3:30 PM" },
  { title: "Component Token Audit", time: "11:00 AM" },
  { title: "Release Candidate QA", time: "5:00 PM" },
  { title: "Customer Onboarding", time: "2:00 PM" },
  { title: "CLI Registry Dry-Run", time: "4:15 PM" },
  { title: "Weekend Sprint Planning", time: "10:30 AM" },
  { title: "Demo Recording", time: "1:00 PM" },
]

export interface WeekStripAgendaProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function WeekStripAgenda({ surface = "obsidian", className }: WeekStripAgendaProps) {
  const cal = useCalendarGrid()
  const [customEvents, setCustomEvents] = React.useState<Record<string, { title: string; time: string }>>({})
  const [adding, setAdding] = React.useState(false)
  const [draft, setDraft] = React.useState("")

  const fallback = PRESET_EVENTS[cal.selected.getDay()]
  const activeEvent = customEvents[cal.selectedKey] ?? fallback

  const save = (e: React.FormEvent) => {
    e.preventDefault()
    if (!draft.trim()) return
    setCustomEvents((prev) => ({ ...prev, [cal.selectedKey]: { title: draft.trim(), time: "Custom · Today" } }))
    setDraft("")
    setAdding(false)
  }

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold">{cal.monthLabel} {cal.year}</span>
        <VelocityWidgetAction onClick={() => setAdding((v) => !v)} className="h-6 gap-1 px-2.5 text-[10px] font-medium">
          {adding ? <X className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
          {adding ? "Close" : "Add Event"}
        </VelocityWidgetAction>
      </div>

      <div className="my-auto grid grid-cols-7 gap-1.5">
        {cal.weekStrip.map((d, i) => (
          <button
            key={d.key}
            type="button"
            onClick={() => cal.selectDate(d.date)}
            className={cn(
              "flex flex-col items-center rounded-xl border py-1.5 transition",
              d.isSelected
                ? "border-emerald-500 bg-emerald-500 text-zinc-950 font-bold"
                : "border-black/[0.06] dark:border-white/[0.07] bg-zinc-50/70 dark:bg-white/[0.03]",
            )}
          >
            <span className="text-[9px] uppercase opacity-75">{NAMES[i]}</span>
            <span className="font-mono text-xs font-bold">{d.day}</span>
          </button>
        ))}
      </div>

      {adding ? (
        <form onSubmit={save} className="flex items-center gap-1.5">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Event title for selected day…"
            className="h-7 flex-1 rounded-full border border-black/10 dark:border-white/10 bg-zinc-100 dark:bg-white/5 px-3 text-[11px] outline-none focus:border-emerald-500"
          />
          <button type="submit" className="h-7 rounded-full bg-emerald-500 px-3 text-[10px] font-semibold text-zinc-950">
            Save
          </button>
        </form>
      ) : (
        <div className="flex items-center justify-between rounded-xl border border-black/[0.06] dark:border-white/[0.07] bg-zinc-50/70 dark:bg-white/[0.03] px-3 py-1.5 text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <span className="h-2 w-2 rounded-full bg-sky-500 shrink-0" />
            <span className="truncate font-semibold">{activeEvent.title}</span>
          </div>
          <span className="font-mono text-[10px] text-zinc-500 shrink-0">{activeEvent.time}</span>
        </div>
      )}
    </VelocityWidget>
  )
}
