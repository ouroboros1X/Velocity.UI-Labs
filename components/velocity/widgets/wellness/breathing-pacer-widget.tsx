"use client"

import * as React from "react"
import { Wind, Play, Pause } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const PHASES = ["Inhale", "Hold", "Exhale", "Hold"] as const

export interface BreathingPacerWidgetProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function BreathingPacerWidget({ surface = "obsidian", className }: BreathingPacerWidgetProps) {
  const [running, setRunning] = React.useState(false)
  const [phaseIdx, setPhaseIdx] = React.useState(0)
  const [count, setCount] = React.useState(4)

  React.useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => {
      setCount((c) => {
        if (c <= 1) {
          setPhaseIdx((p) => (p + 1) % 4)
          return 4
        }
        return c - 1
      })
    }, 1000)
    return () => window.clearInterval(id)
  }, [running])

  const phase = PHASES[phaseIdx]
  const expanded = phase === "Inhale" || (phase === "Hold" && phaseIdx === 1)

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between text-[10px]">
        <span className="inline-flex items-center gap-1 font-semibold text-teal-500">
          <Wind className="h-3.5 w-3.5" />
          4-4-4-4 Box
        </span>
        <span className="font-mono text-zinc-500">{count}s</span>
      </div>

      <div className="relative mx-auto my-auto flex h-24 w-24 items-center justify-center">
        <div
          className={cn(
            "absolute rounded-full bg-teal-500/20 transition-all duration-1000",
            expanded && running ? "h-24 w-24" : "h-14 w-14",
          )}
        />
        <div
          className={cn(
            "flex flex-col items-center justify-center rounded-full border border-teal-500/40 bg-teal-500/15 transition-all duration-1000",
            expanded && running ? "h-18 w-18" : "h-12 w-12",
          )}
        >
          <span className="text-[11px] font-bold text-teal-400">{running ? phase : "Ready"}</span>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-[10px] text-zinc-500">Calm cadence</span>
        <VelocityWidgetAction
          aria-label={running ? "Pause breathing" : "Start breathing"}
          onClick={() => setRunning((r) => !r)}
          className="h-7 w-7 border-teal-500/40 bg-teal-500 text-zinc-950 hover:bg-teal-400 dark:bg-teal-500 dark:text-zinc-950"
        >
          {running ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3 fill-current" />}
        </VelocityWidgetAction>
      </div>
    </VelocityWidget>
  )
}
