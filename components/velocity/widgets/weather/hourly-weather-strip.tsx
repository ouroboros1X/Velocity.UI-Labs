"use client"

import * as React from "react"
import { Sun, Cloud, CloudRain, Sunset } from "lucide-react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const HOURS = [
  { t: "1PM", temp: 27, rain: 0, Icon: Sun, color: "text-amber-400" },
  { t: "2PM", temp: 29, rain: 5, Icon: Sun, color: "text-amber-400" },
  { t: "3PM", temp: 28, rain: 20, Icon: Cloud, color: "text-zinc-400" },
  { t: "4PM", temp: 25, rain: 55, Icon: CloudRain, color: "text-sky-400" },
  { t: "5PM", temp: 23, rain: 40, Icon: CloudRain, color: "text-sky-400" },
  { t: "6PM", temp: 21, rain: 10, Icon: Sunset, color: "text-orange-400" },
]

export interface HourlyWeatherStripProps {
  surface?: VelocityWidgetSurface
  city?: string
  className?: string
}

export function HourlyWeatherStrip({ surface = "obsidian", city = "Nagpur", className }: HourlyWeatherStripProps) {
  const [selected, setSelected] = React.useState(0)
  const curve = HOURS.map((h, i) => `${i === 0 ? "M" : "L"} ${i * 70 + 25} ${32 - (h.temp - 20) * 2.5}`).join(" ")

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between text-xs">
        <span className="font-bold">{city} · Next 6 Hours</span>
        <span className="font-mono text-[10px] text-sky-500">
          {HOURS[selected].t}: {HOURS[selected].rain}% precip
        </span>
      </div>

      <svg viewBox="0 0 400 32" className="h-6 w-full overflow-visible opacity-75">
        <path d={curve} fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
      </svg>

      <div className="grid grid-cols-6 gap-1.5">
        {HOURS.map((h, idx) => {
          const Icon = h.Icon
          return (
            <button
              key={h.t}
              type="button"
              onClick={() => setSelected(idx)}
              className={cn(
                "flex flex-col items-center justify-between rounded-2xl border py-2 transition",
                selected === idx
                  ? "border-sky-500/50 bg-sky-500/10"
                  : "border-black/[0.06] dark:border-white/[0.07] bg-zinc-50/70 dark:bg-white/[0.03]",
              )}
            >
              <span className="font-mono text-[9px] text-zinc-500">{h.t}</span>
              <Icon className={cn("my-1 h-4 w-4", h.color)} />
              <span className="font-mono text-xs font-bold">{h.temp}°</span>
            </button>
          )
        })}
      </div>
    </VelocityWidget>
  )
}
