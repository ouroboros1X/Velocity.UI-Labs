"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, useCalendarGrid, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"]

export interface MiniMonthCalendarProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function MiniMonthCalendar({ surface = "obsidian", className }: MiniMonthCalendarProps) {
  const cal = useCalendarGrid()

  return (
    <VelocityWidget size="sm" surface={surface} className={cn("gap-1.5", className)}>
      <div className="flex items-center justify-between">
        <button type="button" onClick={cal.goToday} className="text-xs font-bold tracking-tight text-rose-500">
          {cal.monthShort} {cal.year}
        </button>
        <div className="flex items-center gap-1">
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
              !c.inMonth && "text-zinc-400/40",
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
    </VelocityWidget>
  )
}
