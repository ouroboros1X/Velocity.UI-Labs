"use client"

import * as React from "react"
import { VelocityWidget, VelocityWidgetAction, useLiveClock, type VelocityWidgetSurface } from "../_core"

export interface FlipDigitalClockProps {
  surface?: VelocityWidgetSurface
  timezone?: string
  className?: string
}

function FlapCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-1 flex-col items-center gap-1">
      <div className="relative flex h-20 w-full items-center justify-center overflow-hidden rounded-2xl border border-black/[0.08] dark:border-white/[0.1] bg-zinc-100 dark:bg-[#141418] shadow-inner">
        <span className="font-mono text-3xl font-bold tracking-tight">{value}</span>
        <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-black/15 dark:bg-black/60" />
      </div>
      <span className="text-[9px] font-semibold uppercase tracking-widest text-zinc-500">{label}</span>
    </div>
  )
}

export function FlipDigitalClock({ surface = "obsidian", timezone, className }: FlipDigitalClockProps) {
  const [use24h, setUse24h] = React.useState(true)
  const clock = useLiveClock(timezone, false)
  const h = String(use24h ? clock.hours24 : clock.hours).padStart(2, "0")
  const m = String(clock.minutes).padStart(2, "0")
  const s = String(clock.seconds).padStart(2, "0")

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold">
          {clock.weekdayShort}, {clock.monthShort} {clock.dayNumber}
        </span>
        <div className="flex items-center gap-2">
          {!use24h && <span className="font-mono text-[10px] font-semibold text-emerald-500">{clock.ampm}</span>}
          <VelocityWidgetAction onClick={() => setUse24h((v) => !v)} className="h-6 px-2.5 text-[10px] font-medium">
            {use24h ? "24H" : "12H"}
          </VelocityWidgetAction>
        </div>
      </div>

      <div className="my-auto flex items-center gap-2.5 pt-1">
        <FlapCard value={h} label="Hours" />
        <span className="pb-4 font-mono text-2xl font-bold text-zinc-400 animate-pulse">:</span>
        <FlapCard value={m} label="Minutes" />
        <span className="pb-4 font-mono text-2xl font-bold text-zinc-400 animate-pulse">:</span>
        <FlapCard value={s} label="Seconds" />
      </div>
    </VelocityWidget>
  )
}
