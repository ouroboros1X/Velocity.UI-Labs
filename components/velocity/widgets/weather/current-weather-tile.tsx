"use client"

import * as React from "react"
import { Sun, Moon, CloudSun } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, type VelocityWidgetSurface } from "../_core"

const STATES = [
  { temp: 24, condition: "Clear Night", high: 29, low: 15, Icon: Moon, color: "text-indigo-400" },
  { temp: 28, condition: "Sunny", high: 31, low: 17, Icon: Sun, color: "text-amber-400" },
  { temp: 26, condition: "Partly Cloudy", high: 29, low: 18, Icon: CloudSun, color: "text-sky-400" },
]

export interface CurrentWeatherTileProps {
  surface?: VelocityWidgetSurface
  city?: string
  className?: string
}

export function CurrentWeatherTile({ surface = "obsidian", city = "Nagpur", className }: CurrentWeatherTileProps) {
  const [unit, setUnit] = React.useState<"C" | "F">("C")
  const [idx, setIdx] = React.useState(0)
  const s = STATES[idx]
  const Icon = s.Icon
  const fmt = (c: number) => (unit === "C" ? c : Math.round((c * 9) / 5 + 32))

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <button type="button" onClick={() => setIdx((i) => (i + 1) % STATES.length)} className="text-xs font-bold hover:opacity-80">
          {city}
        </button>
        <VelocityWidgetAction
          aria-label="Toggle Celsius or Fahrenheit"
          onClick={() => setUnit((u) => (u === "C" ? "F" : "C"))}
          className="h-6 px-2 font-mono text-[10px] font-bold"
        >
          °{unit}
        </VelocityWidgetAction>
      </div>

      <div className="my-auto flex items-center justify-between">
        <span className="font-mono text-5xl font-bold tracking-tight">{fmt(s.temp)}°</span>
        <Icon className={`h-9 w-9 ${s.color}`} />
      </div>

      <div className="flex items-center justify-between text-[11px] text-zinc-500">
        <span>{s.condition}</span>
        <span className="font-mono">H:{fmt(s.high)}° L:{fmt(s.low)}°</span>
      </div>
    </VelocityWidget>
  )
}
