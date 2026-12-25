"use client"

import * as React from "react"
import { Sun, Cloud, CloudRain, Sunset } from "lucide-react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const HOURS = [
  { time: "12PM", temp: 27, rain: "0%", icon: Sun, color: "text-amber-400" },
  { time: "1PM", temp: 29, rain: "0%", icon: Sun, color: "text-amber-400" },
  { time: "2PM", temp: 30, rain: "10%", icon: Cloud, color: "text-zinc-400" },
  { time: "3PM", temp: 28, rain: "40%", icon: CloudRain, color: "text-sky-400" },
  { time: "4PM", temp: 25, rain: "60%", icon: CloudRain, color: "text-sky-400" },
  { time: "5PM", temp: 23, rain: "15%", icon: Sunset, color: "text-orange-400" },
]

export interface HourlyForecastStripProps {
  surface?: VelocityWidgetSurface
  city?: string
  className?: string
}

export function HourlyForecastStrip({ surface = "obsidian", city = "Bengaluru", className }: HourlyForecastStripProps) {
  const [selected, setSelected] = React.useState(0)
  const [unit, setUnit] = React.useState<"C" | "F">("C")
  const formatT = (c: number) => (unit === "C" ? `${c}°` : `${Math.round((c * 9) / 5 + 32)}°`)

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold">{city}</span>
          <span className="text-[10px] text-zinc-500">
            {HOURS[selected].time} · Rain {HOURS[selected].rain}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setUnit((u) => (u === "C" ? "F" : "C"))}
          className="rounded-full border border-black/[0.08] dark:border-white/[0.1] px-2.5 py-0.5 font-mono text-[10px] font-semibold"
        >
          °{unit}
        </button>
      </div>

      <div className="my-auto grid grid-cols-6 gap-2 pt-2">
        {HOURS.map((h, idx) => {
          const Icon = h.icon
          return (
            <button
              key={h.time}
              type="button"
              onClick={() => setSelected(idx)}
              className={cn(
                "flex flex-col items-center justify-between rounded-2xl border py-2.5 transition",
                selected === idx
                  ? "border-sky-500/50 bg-sky-500/10"
                  : "border-black/[0.06] dark:border-white/[0.07] bg-zinc-50/70 dark:bg-white/[0.03]",
              )}
            >
              <span className="font-mono text-[10px] text-zinc-500">{h.time}</span>
              <Icon className={cn("my-2 h-4 w-4", h.color)} />
              <span className="font-mono text-xs font-bold">{formatT(h.temp)}</span>
            </button>
          )
        })}
      </div>
    </VelocityWidget>
  )
}
