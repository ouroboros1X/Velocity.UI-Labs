"use client"

import * as React from "react"
import { Cpu } from "lucide-react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

export interface CpuRamSparkTileProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function CpuRamSparkTile({ surface = "obsidian", className }: CpuRamSparkTileProps) {
  const [mode, setMode] = React.useState<"cpu" | "ram">("cpu")
  const [pct, setPct] = React.useState(36)

  React.useEffect(() => {
    const id = window.setInterval(() => {
      setPct((p) => {
        const delta = ((p * 7 + 3) % 11) - 5
        return Math.max(18, Math.min(89, p + delta))
      })
    }, 1800)
    return () => window.clearInterval(id)
  }, [])

  const displayVal = mode === "cpu" ? pct : Math.min(94, pct + 24)
  const radius = 34
  const circ = 2 * Math.PI * radius
  const offset = circ * (1 - displayVal / 100)

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between text-[10px]">
        <span className="inline-flex items-center gap-1 font-semibold">
          <Cpu className="h-3 w-3 text-emerald-500" />
          Telemetry
        </span>
        <div className="flex rounded-full border border-black/[0.08] dark:border-white/[0.1] p-0.5 text-[9px]">
          {(["cpu", "ram"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={cn(
                "rounded-full px-1.5 py-0.5 uppercase font-semibold",
                mode === m ? "bg-emerald-500 text-zinc-950" : "text-zinc-500",
              )}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className="relative mx-auto my-auto flex h-24 w-24 items-center justify-center">
        <svg viewBox="0 0 84 84" className="h-24 w-24 -rotate-90">
          <circle cx="42" cy="42" r={radius} fill="none" stroke="currentColor" strokeOpacity="0.1" strokeWidth="7" />
          <circle
            cx="42"
            cy="42"
            r={radius}
            fill="none"
            stroke={displayVal > 75 ? "#f59e0b" : "#10b981"}
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={offset}
            className="transition-all duration-500"
          />
        </svg>
        <div className="absolute text-center">
          <div className="font-mono text-xl font-bold leading-none">{displayVal}%</div>
          <div className="mt-0.5 text-[9px] uppercase text-zinc-500">{mode}</div>
        </div>
      </div>

      <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500">
        <span>8 cores</span>
        <span>142 procs</span>
      </div>
    </VelocityWidget>
  )
}
