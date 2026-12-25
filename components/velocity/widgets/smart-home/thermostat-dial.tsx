"use client"

import * as React from "react"
import { Minus, Plus, Flame } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const MODES = ["Cool", "Heat", "Eco"] as const

export interface ThermostatDialProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThermostatDial({ surface = "obsidian", className }: ThermostatDialProps) {
  const [temp, setTemp] = React.useState(22)
  const [mode, setMode] = React.useState<(typeof MODES)[number]>("Eco")
  const pct = Math.max(0, Math.min(1, (temp - 15) / 15))
  const arcLen = 157
  const offset = arcLen * (1 - pct)
  const accent = mode === "Heat" ? "#f97316" : mode === "Cool" ? "#38bdf8" : "#10b981"

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div
        aria-hidden
        className="pointer-events-none absolute -top-10 left-1/2 h-24 w-24 -translate-x-1/2 rounded-full blur-2xl opacity-25 transition-colors"
        style={{ background: accent }}
      />
      <div className="flex items-center justify-between text-[10px]">
        <span className="inline-flex items-center gap-1 font-semibold">
          <Flame className="h-3 w-3" style={{ color: accent }} />
          Living
        </span>
        <div className="flex gap-0.5 rounded-full border border-black/[0.08] dark:border-white/[0.1] p-0.5 text-[8px]">
          {MODES.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={cn(
                "rounded-full px-1.5 py-0.5 font-semibold transition",
                mode === m ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-950" : "text-zinc-500",
              )}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className="relative mx-auto my-auto flex flex-col items-center">
        <svg viewBox="0 0 120 74" className="h-24 w-32">
          <path d="M 10 66 A 50 50 0 0 1 110 66" fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="8.5" strokeLinecap="round" />
          <path
            d="M 10 66 A 50 50 0 0 1 110 66"
            fill="none"
            stroke={accent}
            strokeWidth="8.5"
            strokeLinecap="round"
            strokeDasharray={arcLen}
            strokeDashoffset={offset}
            className="transition-all duration-300"
          />
        </svg>
        <div className="-mt-8 text-center">
          <div className="font-mono text-2xl font-bold leading-none">{temp}°C</div>
          <div className="mt-0.5 text-[9px] text-zinc-500">{mode} active</div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <VelocityWidgetAction aria-label="Decrease temp" onClick={() => setTemp((t) => Math.max(15, t - 1))} className="h-7 w-7">
          <Minus className="h-3.5 w-3.5" />
        </VelocityWidgetAction>
        <span className="font-mono text-[9px] text-zinc-500">15°–30°</span>
        <VelocityWidgetAction aria-label="Increase temp" onClick={() => setTemp((t) => Math.min(30, t + 1))} className="h-7 w-7">
          <Plus className="h-3.5 w-3.5" />
        </VelocityWidgetAction>
      </div>
    </VelocityWidget>
  )
}
