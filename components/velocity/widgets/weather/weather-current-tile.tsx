"use client"

import * as React from "react"
import { Sun, CloudRain, Wind } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, type VelocityWidgetSurface } from "../_core"

export interface WeatherCurrentTileProps {
  surface?: VelocityWidgetSurface
  city?: string
  tempCelsius?: number
  condition?: "Clear" | "Showers" | "Breezy"
  className?: string
}

export function WeatherCurrentTile({
  surface = "obsidian",
  city = "Nagpur",
  tempCelsius = 27,
  condition = "Clear",
  className,
}: WeatherCurrentTileProps) {
  const [unit, setUnit] = React.useState<"C" | "F">("C")
  const [condIdx, setCondIdx] = React.useState(condition === "Showers" ? 1 : condition === "Breezy" ? 2 : 0)
  const states = [
    { label: "Clear Sky", high: 31, low: 19, icon: Sun, color: "text-amber-400" },
    { label: "Light Rain", high: 24, low: 18, icon: CloudRain, color: "text-sky-400" },
    { label: "Breezy", high: 28, low: 20, icon: Wind, color: "text-emerald-400" },
  ]
  const active = states[condIdx]
  const Icon = active.icon
  const conv = (c: number) => (unit === "C" ? c : Math.round((c * 9) / 5 + 32))

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => setCondIdx((i) => (i + 1) % states.length)}
          className="text-xs font-semibold hover:opacity-80"
        >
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
        <div className="font-mono text-4xl font-bold tracking-tight">
          {conv(tempCelsius)}°
        </div>
        <Icon className={`h-9 w-9 ${active.color}`} />
      </div>

      <div className="flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400">
        <span>{active.label}</span>
        <span className="font-mono">
          H:{conv(active.high)}° L:{conv(active.low)}°
        </span>
      </div>
    </VelocityWidget>
  )
}
