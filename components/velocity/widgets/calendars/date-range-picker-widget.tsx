"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight, Check } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, useCalendarGrid, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"]

export interface DateRangePickerWidgetProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function DateRangePickerWidget({ surface = "obsidian", className }: DateRangePickerWidgetProps) {
  const cal = useCalendarGrid()
  const [startKey, setStartKey] = React.useState("2026-04-06")
  const [endKey, setEndKey] = React.useState<string | null>("2026-04-12")
  const [applied, setApplied] = React.useState(false)

  const pick = (key: string) => {
    setApplied(false)
    if (!startKey || (startKey && endKey)) {
      setStartKey(key)
      setEndKey(null)
    } else if (key < startKey) {
      setEndKey(startKey)
      setStartKey(key)
    } else {
      setEndKey(key)
    }
  }

  const applyPreset = (days: number) => {
    const start = new Date(cal.year, cal.month, 1)
    const end = new Date(cal.year, cal.month, Math.min(28, days))
    const fmt = (d: Date) =>
      `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`
    setStartKey(fmt(start))
    setEndKey(fmt(end))
    setApplied(false)
  }

  return (
    <VelocityWidget size="lg" surface={surface} className={cn("justify-between gap-2.5", className)}>
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm font-bold">{cal.monthLabel} {cal.year}</div>
          <div className="font-mono text-[10px] text-zinc-500">
            {startKey} → {endKey ?? "Select end"}
          </div>
        </div>
        <div className="flex items-center gap-1">
          <VelocityWidgetAction aria-label="Previous month" onClick={cal.prevMonth} className="h-7 w-7">
            <ChevronLeft className="h-3.5 w-3.5" />
          </VelocityWidgetAction>
          <VelocityWidgetAction aria-label="Next month" onClick={cal.nextMonth} className="h-7 w-7">
            <ChevronRight className="h-3.5 w-3.5" />
          </VelocityWidgetAction>
        </div>
      </div>

      <div className="flex gap-1.5">
        {[
          { label: "7D", days: 7 },
          { label: "30D", days: 28 },
          { label: "This Quarter", days: 21 },
        ].map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => applyPreset(p.days)}
            className="rounded-full border border-black/[0.08] dark:border-white/[0.1] px-2.5 py-0.5 text-[10px] font-medium hover:border-emerald-500/40"
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-7 text-center text-[10px] font-semibold text-zinc-400">
        {WEEKDAYS.map((w) => (
          <span key={w}>{w}</span>
        ))}
      </div>

      <div className="grid flex-1 grid-cols-7 gap-1 text-center text-xs">
        {cal.cells.map((c) => {
          const isEdge = c.key === startKey || c.key === endKey
          const inRange = !!(startKey && endKey && c.key > startKey && c.key < endKey)
          return (
            <button
              key={c.key}
              type="button"
              onClick={() => pick(c.key)}
              className={cn(
                "flex items-center justify-center rounded-xl font-mono transition",
                !c.inMonth && "opacity-30",
                isEdge && "bg-emerald-500 font-bold text-zinc-950",
                inRange && "bg-emerald-500/15 text-emerald-500",
                !isEdge && !inRange && "hover:bg-zinc-200/70 dark:hover:bg-white/[0.06]",
              )}
            >
              {c.day}
            </button>
          )
        })}
      </div>

      <div className="flex items-center justify-between pt-1">
        <button
          type="button"
          onClick={() => {
            setStartKey(`${cal.year}-${String(cal.month + 1).padStart(2, "0")}-01`)
            setEndKey(null)
            setApplied(false)
          }}
          className="text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
        >
          Reset
        </button>
        <button
          type="button"
          onClick={() => setApplied(true)}
          className="inline-flex items-center gap-1 rounded-full bg-emerald-500 px-3.5 py-1.5 text-xs font-semibold text-zinc-950 hover:bg-emerald-400 transition"
        >
          {applied && <Check className="h-3.5 w-3.5" />}
          {applied ? "Applied" : "Apply Range"}
        </button>
      </div>
    </VelocityWidget>
  )
}
