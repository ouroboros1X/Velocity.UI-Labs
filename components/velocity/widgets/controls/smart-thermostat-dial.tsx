"use client"

import * as React from "react"
import { Minus, Plus, Thermometer } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, type VelocityWidgetSurface } from "../_core"

const MODES = ["Cool", "Eco", "Heat"] as const

export interface SmartThermostatDialProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function SmartThermostatDial({ surface = "obsidian", className }: SmartThermostatDialProps) {
  const [target, setTarget] = React.useState(21)
  const [modeIdx, setModeIdx] = React.useState(1)
  const pct = Math.max(0, Math.min(1, (target - 14) / 18))
  const arcLen = 157
  const offset = arcLen * (1 - pct)
  const mode = MODES[modeIdx]
  const color = mode === "Heat" ? "#f97316" : mode === "Cool" ? "#38bdf8" : "#10b981"

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between text-[10px]">
        <span className="inline-flex items-center gap-1 font-semibold">
          <Thermometer className="h-3.5 w-3.5" style={{ color }} />
          Studio
        </span>
        <button
          type="button"
          onClick={() => setModeIdx((m) => (m + 1) % MODES.length)}
          className="rounded-full border border-black/[0.08] dark:border-white/[0.1] px-2 py-0.5 font-mono text-[9px] font-semibold"
          style={{ color }}
        >
          {mode}
        </button>
      </div>

      <div className="relative mx-auto my-auto flex flex-col items-center">
        <svg viewBox="0 0 120 74" className="h-24 w-32">
          <path
            d="M 10 66 A 50 50 0 0 1 110 66"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.12"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M 10 66 A 50 50 0 0 1 110 66"
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={arcLen}
            strokeDashoffset={offset}
            className="transition-all duration-300"
          />
        </svg>
        <div className="-mt-8 text-center">
          <div className="font-mono text-2xl font-bold leading-none">{target}°C</div>
          <div className="mt-0.5 text-[9px] text-zinc-500">Ambient 22°</div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <VelocityWidgetAction aria-label="Decrease temperature" onClick={() => setTarget((t) => Math.max(14, t - 1))} className="h-7 w-7">
          <Minus className="h-3.5 w-3.5" />
        </VelocityWidgetAction>
        <span className="text-[10px] text-zinc-500">14°–32°</span>
        <VelocityWidgetAction aria-label="Increase temperature" onClick={() => setTarget((t) => Math.min(32, t + 1))} className="h-7 w-7">
          <Plus className="h-3.5 w-3.5" />
        </VelocityWidgetAction>
      </div>
    </VelocityWidget>
  )
}
