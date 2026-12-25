"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, useCalendarGrid, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"]

export interface SplitDateCalendarProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function SplitDateCalendar({ surface = "obsidian", className }: SplitDateCalendarProps) {
  const cal = useCalendarGrid()
  const weekday = new Intl.DateTimeFormat("en-US", { weekday: "short" }).format(cal.selected)
  const month = new Intl.DateTimeFormat("en-US", { month: "short" }).format(cal.selected)

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="grid h-full grid-cols-[125px_1fr] items-center gap-4">
        <div className="flex h-full flex-col justify-between border-r border-black/[0.06] dark:border-white/[0.07] pr-3">
          <div className="flex items-center gap-1.5 text-xs font-semibold">
            <span className="text-rose-500">{weekday}</span>
            <span className="text-zinc-500">{month}</span>
          </div>
          <div className="font-mono text-6xl font-bold leading-none tracking-tighter">
            {cal.selected.getDate()}
          </div>
          <button
            type="button"
            onClick={cal.goToday}
            className="text-left text-[10px] font-medium text-emerald-500 hover:underline"
          >
            Jump to Today
          </button>
        </div>

        <div className="flex h-full flex-col justify-between gap-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold">{cal.monthLabel} {cal.year}</span>
            <div className="flex gap-1">
              <VelocityWidgetAction aria-label="Previous month" onClick={cal.prevMonth} className="h-5 w-5">
                <ChevronLeft className="h-3 w-3" />
              </VelocityWidgetAction>
              <VelocityWidgetAction aria-label="Next month" onClick={cal.nextMonth} className="h-5 w-5">
                <ChevronRight className="h-3 w-3" />
              </VelocityWidgetAction>
            </div>
          </div>

          <div className="grid grid-cols-7 text-center text-[9px] font-semibold text-zinc-400">
            {WEEKDAYS.map((w, i) => (
              <span key={i}>{w}</span>
            ))}
          </div>

          <div className="grid flex-1 grid-cols-7 gap-y-0.5 text-center text-[10px]">
            {cal.cells.map((c) => (
              <button
                key={c.key}
                type="button"
                onClick={() => cal.selectDate(c.date)}
                className={cn(
                  "mx-auto flex h-5 w-5 items-center justify-center rounded-full transition",
                  !c.inMonth && "text-zinc-400/35",
                  c.isSelected
                    ? "bg-emerald-500 font-bold text-zinc-950"
                    : c.isToday
                      ? "bg-rose-500/20 font-bold text-rose-500"
                      : "hover:bg-zinc-200/70 dark:hover:bg-white/10",
                )}
              >
                {c.day}
              </button>
            ))}
          </div>
        </div>
      </div>
    </VelocityWidget>
  )
}
