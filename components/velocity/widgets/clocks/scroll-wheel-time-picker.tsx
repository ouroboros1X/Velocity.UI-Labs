"use client"

import * as React from "react"
import { Check, X } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const HOURS = Array.from({ length: 12 }, (_, i) => i + 1)
const MINUTES = Array.from({ length: 60 }, (_, i) => i)
const PERIODS = ["AM", "PM"] as const

export interface ScrollWheelTimePickerProps {
  surface?: VelocityWidgetSurface
  defaultHour?: number
  defaultMinute?: number
  defaultPeriod?: "AM" | "PM"
  onConfirm?: (formatted: string) => void
  className?: string
}

export function ScrollWheelTimePicker({
  surface = "obsidian",
  defaultHour = 9,
  defaultMinute = 30,
  defaultPeriod = "AM",
  onConfirm,
  className,
}: ScrollWheelTimePickerProps) {
  const [hour, setHour] = React.useState(defaultHour)
  const [minute, setMinute] = React.useState(defaultMinute)
  const [period, setPeriod] = React.useState<"AM" | "PM">(defaultPeriod)
  const [savedLabel, setSavedLabel] = React.useState<string | null>(null)

  const stepHour = (d: number) => setHour((h) => ((h - 1 + d + 12) % 12) + 1)
  const stepMinute = (d: number) => setMinute((m) => (m + d + 60) % 60)
  const togglePeriod = () => setPeriod((p) => (p === "AM" ? "PM" : "AM"))

  const prevHour = ((hour - 2 + 12) % 12) + 1
  const nextHour = (hour % 12) + 1
  const prevMin = (minute - 1 + 60) % 60
  const nextMin = (minute + 1) % 60

  const formatted = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")} ${period}`

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between text-[10px]">
        <span className="font-semibold uppercase tracking-wider text-zinc-500">Pick Time</span>
        <span className="font-mono font-semibold text-emerald-500">{savedLabel ?? formatted}</span>
      </div>

      <div className="relative my-auto grid grid-cols-3 items-center gap-1 rounded-2xl border border-black/[0.06] dark:border-white/[0.07] bg-zinc-100/60 dark:bg-white/[0.03] px-2 py-2.5 text-center">
        <div className="pointer-events-none absolute inset-x-2 top-1/2 h-7 -translate-y-1/2 rounded-lg bg-black/[0.06] dark:bg-white/[0.08]" />

        {/* Hour column */}
        <div
          tabIndex={0}
          role="spinbutton"
          aria-label="Hour"
          aria-valuenow={hour}
          aria-valuemin={1}
          aria-valuemax={12}
          onWheel={(e) => {
            e.preventDefault()
            stepHour(e.deltaY > 0 ? 1 : -1)
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowUp") { e.preventDefault(); stepHour(-1) }
            if (e.key === "ArrowDown") { e.preventDefault(); stepHour(1) }
          }}
          className="relative z-10 flex flex-col items-center gap-1 outline-none cursor-ns-resize"
        >
          <button type="button" onClick={() => stepHour(-1)} className="text-[11px] text-zinc-400/70 hover:text-zinc-600">
            {String(prevHour).padStart(2, "0")}
          </button>
          <span className="font-mono text-base font-bold leading-7">{String(hour).padStart(2, "0")}</span>
          <button type="button" onClick={() => stepHour(1)} className="text-[11px] text-zinc-400/70 hover:text-zinc-600">
            {String(nextHour).padStart(2, "0")}
          </button>
        </div>

        {/* Minute column */}
        <div
          tabIndex={0}
          role="spinbutton"
          aria-label="Minute"
          aria-valuenow={minute}
          aria-valuemin={0}
          aria-valuemax={59}
          onWheel={(e) => {
            e.preventDefault()
            stepMinute(e.deltaY > 0 ? 1 : -1)
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowUp") { e.preventDefault(); stepMinute(-1) }
            if (e.key === "ArrowDown") { e.preventDefault(); stepMinute(1) }
          }}
          className="relative z-10 flex flex-col items-center gap-1 outline-none cursor-ns-resize"
        >
          <button type="button" onClick={() => stepMinute(-1)} className="text-[11px] text-zinc-400/70 hover:text-zinc-600">
            {String(prevMin).padStart(2, "0")}
          </button>
          <span className="font-mono text-base font-bold leading-7">{String(minute).padStart(2, "0")}</span>
          <button type="button" onClick={() => stepMinute(1)} className="text-[11px] text-zinc-400/70 hover:text-zinc-600">
            {String(nextMin).padStart(2, "0")}
          </button>
        </div>

        {/* AM/PM column */}
        <div
          tabIndex={0}
          role="button"
          aria-label="AM or PM"
          onClick={togglePeriod}
          onKeyDown={(e) => {
            if (e.key === "ArrowUp" || e.key === "ArrowDown" || e.key === " ") {
              e.preventDefault()
              togglePeriod()
            }
          }}
          className="relative z-10 flex flex-col items-center gap-1 outline-none cursor-pointer"
        >
          <span className={cn("text-[10px]", period === "AM" ? "opacity-0" : "text-zinc-400")}>AM</span>
          <span className="font-mono text-xs font-bold leading-7">{period}</span>
          <span className={cn("text-[10px]", period === "PM" ? "opacity-0" : "text-zinc-400")}>PM</span>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <VelocityWidgetAction
          aria-label="Reset picker"
          onClick={() => {
            setHour(defaultHour)
            setMinute(defaultMinute)
            setPeriod(defaultPeriod)
            setSavedLabel(null)
          }}
          className="h-7 w-7 border-rose-500/30 bg-rose-500/10 text-rose-500 hover:bg-rose-500/20"
        >
          <X className="h-3.5 w-3.5" />
        </VelocityWidgetAction>
        <span className="text-[10px] text-zinc-500">{savedLabel ? "Saved" : "Wheel / Keys"}</span>
        <VelocityWidgetAction
          aria-label="Confirm time"
          onClick={() => {
            setSavedLabel(formatted)
            onConfirm?.(formatted)
          }}
          className="h-7 w-7 border-emerald-500/30 bg-emerald-500/15 text-emerald-500 hover:bg-emerald-500/25"
        >
          <Check className="h-3.5 w-3.5" />
        </VelocityWidgetAction>
      </div>
    </VelocityWidget>
  )
}
