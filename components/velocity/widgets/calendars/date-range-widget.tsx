"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight, CalendarRange } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, VelocityWidgetBadge, useCalendarGrid, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"]

export interface DateRangeWidgetProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function DateRangeWidget({ surface = "obsidian", className }: DateRangeWidgetProps) {
  const cal = useCalendarGrid()
  const [startKey, setStartKey] = React.useState<string>("2026-04-10")
  const [endKey, setEndKey] = React.useState<string | null>("2026-04-18")

  const pick = (key: string) => {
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

  const nights = React.useMemo(() => {
    if (!startKey || !endKey) return 1
    const diff = (new Date(endKey).getTime() - new Date(startKey).getTime()) / (1000 * 60 * 60 * 24)
    return Math.max(1, Math.round(diff) + 1)
  }, [startKey, endKey])

  return (
    <VelocityWidget size="lg" surface={surface} className={cn("justify-between gap-3", className)}>
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm font-bold">{cal.monthLabel} {cal.year}</div>
          <div className="text-[11px] text-zinc-500">
            {startKey} → {endKey ?? "Select end date"}
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <VelocityWidgetBadge className="text-emerald-500">
            <CalendarRange className="h-3 w-3" />
            {nights} days
          </VelocityWidgetBadge>
          <VelocityWidgetAction aria-label="Previous month" onClick={cal.prevMonth} className="h-7 w-7">
            <ChevronLeft className="h-3.5 w-3.5" />
          </VelocityWidgetAction>
          <VelocityWidgetAction aria-label="Next month" onClick={cal.nextMonth} className="h-7 w-7">
            <ChevronRight className="h-3.5 w-3.5" />
          </VelocityWidgetAction>
        </div>
      </div>

      <div className="grid grid-cols-7 text-center text-[11px] font-semibold text-zinc-400">
        {WEEKDAYS.map((w) => (
          <span key={w}>{w}</span>
        ))}
      </div>

      <div className="grid flex-1 grid-cols-7 gap-1 text-center text-xs">
        {cal.cells.map((c) => {
          const isStart = c.key === startKey
          const isEnd = c.key === endKey
          const inRange = !!(startKey && endKey && c.key > startKey && c.key < endKey)
          return (
            <button
              key={c.key}
              type="button"
              onClick={() => pick(c.key)}
              className={cn(
                "flex items-center justify-center rounded-xl transition font-mono",
                !c.inMonth && "text-zinc-400/35",
                (isStart || isEnd) && "bg-emerald-500 font-bold text-zinc-950",
                inRange && "bg-emerald-500/15 text-emerald-500 font-medium",
                !isStart && !isEnd && !inRange && "hover:bg-zinc-200/70 dark:hover:bg-white/[0.06]",
              )}
            >
              {c.day}
            </button>
          )
        })}
      </div>
    </VelocityWidget>
  )
}
