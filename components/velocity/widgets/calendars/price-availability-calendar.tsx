"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, VelocityWidgetBadge, useCalendarGrid, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"]

function priceForDay(day: number) {
  const base = [137, 118, 91, 82, 95, 142, 164, 129, 86, 82, 108, 124, 152, 148, 94, 82, 89, 115, 134, 146, 119, 82, 88, 104, 139, 158, 122, 85, 91, 112, 132]
  return base[(day - 1) % base.length]
}

export interface PriceAvailabilityCalendarProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function PriceAvailabilityCalendar({ surface = "obsidian", className }: PriceAvailabilityCalendarProps) {
  const cal = useCalendarGrid()
  const [startKey, setStartKey] = React.useState<string>("2026-04-09")
  const [endKey, setEndKey] = React.useState<string | null>("2026-04-12")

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

  const total = React.useMemo(() => {
    return cal.cells
      .filter((c) => {
        if (!startKey) return false
        if (!endKey) return c.key === startKey
        return c.key >= startKey && c.key <= endKey
      })
      .reduce((acc, c) => acc + priceForDay(c.day), 0)
  }, [cal.cells, startKey, endKey])

  return (
    <VelocityWidget size="lg" surface={surface} className={cn("justify-between gap-3", className)}>
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm font-bold">{cal.monthLabel} {cal.year}</div>
          <div className="text-[11px] text-zinc-500">Lowest nightly fares highlighted</div>
        </div>
        <div className="flex items-center gap-1.5">
          <VelocityWidgetBadge className="border-emerald-500/30 bg-emerald-500/10 text-emerald-500 font-mono">
            Total ${total || 82}
          </VelocityWidgetBadge>
          <VelocityWidgetAction aria-label="Previous month" onClick={cal.prevMonth} className="h-7 w-7">
            <ChevronLeft className="h-3.5 w-3.5" />
          </VelocityWidgetAction>
          <VelocityWidgetAction aria-label="Next month" onClick={cal.nextMonth} className="h-7 w-7">
            <ChevronRight className="h-3.5 w-3.5" />
          </VelocityWidgetAction>
        </div>
      </div>

      <div className="grid grid-cols-7 text-center text-[10px] font-semibold text-zinc-400">
        {WEEKDAYS.map((w) => (
          <span key={w}>{w}</span>
        ))}
      </div>

      <div className="grid flex-1 grid-cols-7 gap-1 text-center">
        {cal.cells.map((c) => {
          const price = priceForDay(c.day)
          const cheap = price <= 88
          const active = c.key === startKey || c.key === endKey
          const inRange = !!(startKey && endKey && c.key > startKey && c.key < endKey)
          return (
            <button
              key={c.key}
              type="button"
              onClick={() => pick(c.key)}
              className={cn(
                "flex flex-col items-center justify-center rounded-xl py-1 transition",
                !c.inMonth && "opacity-30",
                active
                  ? "bg-emerald-500 text-zinc-950 font-bold"
                  : inRange
                    ? "bg-emerald-500/15 text-emerald-500"
                    : "hover:bg-zinc-200/60 dark:hover:bg-white/[0.06]",
              )}
            >
              <span className="font-mono text-[11px] font-semibold leading-tight">{c.day}</span>
              <span
                className={cn(
                  "font-mono text-[8px] leading-tight",
                  active ? "text-zinc-950/80" : cheap ? "text-emerald-500 font-semibold" : "text-zinc-400",
                )}
              >
                ${price}
              </span>
            </button>
          )
        })}
      </div>
    </VelocityWidget>
  )
}
