"use client"

import * as React from "react"
import { Check, Clock } from "lucide-react"
import { VelocityWidget, VelocityWidgetBadge, useCalendarGrid, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const SLOTS = ["09:30 AM", "11:00 AM", "02:30 PM", "04:00 PM"]

export interface BookingSlotPickerProps {
  surface?: VelocityWidgetSurface
  title?: string
  className?: string
}

export function BookingSlotPicker({
  surface = "obsidian",
  title = "1:1 Architecture Review",
  className,
}: BookingSlotPickerProps) {
  const cal = useCalendarGrid()
  const [slot, setSlot] = React.useState(SLOTS[1])
  const [booked, setBooked] = React.useState(false)

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="truncate text-xs font-bold">{title}</div>
          <div className="text-[10px] text-zinc-500">
            30 min · {cal.monthShort} {cal.selected.getDate()} · {slot}
          </div>
        </div>
        <VelocityWidgetBadge>
          <Clock className="h-3 w-3 text-sky-500" />
          30m
        </VelocityWidgetBadge>
      </div>

      <div className="my-auto grid grid-cols-4 gap-2">
        {SLOTS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => {
              setSlot(s)
              setBooked(false)
            }}
            className={cn(
              "rounded-xl border py-2 font-mono text-[11px] font-medium transition",
              slot === s
                ? "border-emerald-500 bg-emerald-500/15 text-emerald-500 font-semibold"
                : "border-black/[0.07] dark:border-white/[0.08] hover:border-black/20 dark:hover:border-white/20",
            )}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between gap-2">
        <div className="flex gap-1">
          {cal.weekStrip.slice(1, 5).map((d) => (
            <button
              key={d.key}
              type="button"
              onClick={() => {
                cal.selectDate(d.date)
                setBooked(false)
              }}
              className={cn(
                "rounded-lg px-2 py-1 font-mono text-[10px] transition",
                d.isSelected ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 font-semibold" : "text-zinc-500",
              )}
            >
              {cal.monthShort} {d.day}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setBooked((b) => !b)}
          className={cn(
            "inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[11px] font-semibold transition",
            booked ? "bg-emerald-500/20 text-emerald-500 border border-emerald-500/40" : "bg-emerald-500 text-zinc-950 hover:bg-emerald-400",
          )}
        >
          {booked && <Check className="h-3 w-3" />}
          {booked ? "Booked" : "Confirm Slot"}
        </button>
      </div>
    </VelocityWidget>
  )
}
