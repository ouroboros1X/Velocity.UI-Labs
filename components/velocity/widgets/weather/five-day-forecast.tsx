"use client"

import * as React from "react"
import { Sun, CloudSun, CloudRain, Wind } from "lucide-react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const FORECAST = [
  { day: "Today", low: 15, high: 29, cond: "Clear", Icon: Sun, color: "text-amber-400" },
  { day: "Sat", low: 16, high: 30, cond: "Sunny", Icon: Sun, color: "text-amber-400" },
  { day: "Sun", low: 18, high: 27, cond: "Partly Cloudy", Icon: CloudSun, color: "text-sky-400" },
  { day: "Mon", low: 17, high: 23, cond: "Showers", Icon: CloudRain, color: "text-sky-500" },
  { day: "Tue", low: 14, high: 26, cond: "Breezy", Icon: Wind, color: "text-emerald-400" },
]

export interface FiveDayForecastProps {
  surface?: VelocityWidgetSurface
  city?: string
  className?: string
}

export function FiveDayForecast({ surface = "obsidian", city = "Nagpur", className }: FiveDayForecastProps) {
  const [unit, setUnit] = React.useState<"C" | "F">("C")
  const [selected, setSelected] = React.useState(0)
  const conv = (c: number) => (unit === "C" ? c : Math.round((c * 9) / 5 + 32))

  return (
    <VelocityWidget size="lg" surface={surface} className={cn("justify-between gap-3", className)}>
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold">5-Day Forecast</h3>
          <p className="text-[11px] text-zinc-500">{city} · {FORECAST[selected].cond}</p>
        </div>
        <button
          type="button"
          onClick={() => setUnit((u) => (u === "C" ? "F" : "C"))}
          className="rounded-full border border-black/[0.08] dark:border-white/[0.1] px-2.5 py-1 font-mono text-xs font-bold"
        >
          °{unit}
        </button>
      </div>

      <div className="flex-1 space-y-2.5">
        {FORECAST.map((f, idx) => {
          const Icon = f.Icon
          const leftPct = ((f.low - 12) / 22) * 100
          const widthPct = ((f.high - f.low) / 22) * 100
          return (
            <button
              key={f.day}
              type="button"
              onClick={() => setSelected(idx)}
              className={cn(
                "flex w-full items-center gap-3 rounded-2xl border px-3.5 py-3 text-left transition",
                selected === idx
                  ? "border-amber-500/40 bg-amber-500/10"
                  : "border-black/[0.06] dark:border-white/[0.07] bg-zinc-50/70 dark:bg-white/[0.03]",
              )}
            >
              <span className="w-12 text-xs font-semibold">{f.day}</span>
              <Icon className={cn("h-4 w-4 shrink-0", f.color)} />
              <span className="w-8 text-right font-mono text-xs text-zinc-500">{conv(f.low)}°</span>
              <div className="relative h-2 flex-1 rounded-full bg-zinc-200 dark:bg-white/[0.08]">
                <div
                  className="absolute top-0 h-full rounded-full bg-gradient-to-r from-sky-400 via-amber-400 to-orange-500"
                  style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                />
              </div>
              <span className="w-8 font-mono text-xs font-bold">{conv(f.high)}°</span>
            </button>
          )
        })}
      </div>
    </VelocityWidget>
  )
}
