"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, useCalendarGrid, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

export interface WeekStripCalendarProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function WeekStripCalendar({ surface = "obsidian", className }: WeekStripCalendarProps) {
  const cal = useCalendarGrid()
  const shiftWeek = (delta: number) => {
    const next = new Date(cal.selected)
    next.setDate(next.getDate() + delta * 7)
    cal.selectDate(next)
  }

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-bold">{cal.monthLabel} {cal.year}</span>
          <div className="text-[10px] text-zinc-500">Selected: {cal.selectedKey}</div>
        </div>
        <div className="flex items-center gap-1.5">
          <VelocityWidgetAction onClick={cal.goToday} className="h-6 px-2.5 text-[10px] font-medium">
            Today
          </VelocityWidgetAction>
          <VelocityWidgetAction aria-label="Previous week" onClick={() => shiftWeek(-1)} className="h-6 w-6">
            <ChevronLeft className="h-3.5 w-3.5" />
          </VelocityWidgetAction>
          <VelocityWidgetAction aria-label="Next week" onClick={() => shiftWeek(1)} className="h-6 w-6">
            <ChevronRight className="h-3.5 w-3.5" />
          </VelocityWidgetAction>
        </div>
      </div>

      <div className="my-auto grid grid-cols-7 gap-2 pt-2">
        {cal.weekStrip.map((c, idx) => (
          <button
            key={c.key}
            type="button"
            onClick={() => cal.selectDate(c.date)}
            className={cn(
              "flex flex-col items-center justify-center rounded-2xl border py-2.5 transition",
              c.isSelected
                ? "border-emerald-500 bg-emerald-500 text-zinc-950 font-bold"
                : c.isToday
                  ? "border-rose-500/40 bg-rose-500/10 text-rose-500"
                  : "border-black/[0.06] dark:border-white/[0.07] bg-zinc-50/70 dark:bg-white/[0.03] hover:border-black/20 dark:hover:border-white/20",
            )}
          >
            <span className="text-[9px] uppercase opacity-75">{NAMES[idx]}</span>
            <span className="mt-1 font-mono text-sm font-bold">{c.day}</span>
          </button>
        ))}
      </div>
    </VelocityWidget>
  )
}
