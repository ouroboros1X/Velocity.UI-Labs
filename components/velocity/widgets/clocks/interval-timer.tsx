"use client"

import * as React from "react"
import { Play, Pause, RotateCcw, SkipForward } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, VelocityWidgetBadge, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

export interface IntervalTimerProps {
  surface?: VelocityWidgetSurface
  workSeconds?: number
  restSeconds?: number
  rounds?: number
  className?: string
}

export function IntervalTimer({
  surface = "obsidian",
  workSeconds = 40,
  restSeconds = 20,
  rounds = 6,
  className,
}: IntervalTimerProps) {
  const [phase, setPhase] = React.useState<"work" | "rest">("work")
  const [round, setRound] = React.useState(1)
  const [remaining, setRemaining] = React.useState(workSeconds)
  const [running, setRunning] = React.useState(false)

  const advance = React.useCallback(() => {
    setPhase((prevPhase) => {
      if (prevPhase === "work") {
        setRemaining(restSeconds)
        return "rest"
      }
      setRound((r) => (r >= rounds ? 1 : r + 1))
      setRemaining(workSeconds)
      return "work"
    })
  }, [restSeconds, rounds, workSeconds])

  React.useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          advance()
          return r
        }
        return r - 1
      })
    }, 1000)
    return () => window.clearInterval(id)
  }, [running, advance])

  const reset = () => {
    setRunning(false)
    setPhase("work")
    setRound(1)
    setRemaining(workSeconds)
  }

  const totalPhase = phase === "work" ? workSeconds : restSeconds
  const pct = Math.round(((totalPhase - remaining) / totalPhase) * 100)

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <VelocityWidgetBadge
            className={cn(
              phase === "work"
                ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-500"
                : "border-sky-500/40 bg-sky-500/15 text-sky-500",
            )}
          >
            {phase === "work" ? "WORK" : "REST"}
          </VelocityWidgetBadge>
          <span className="text-xs font-semibold">HIIT Sprint</span>
        </div>
        <span className="font-mono text-xs text-zinc-500">
          Round {round}/{rounds}
        </span>
      </div>

      <div className="my-auto flex items-center justify-between gap-4">
        <div>
          <div className="font-mono text-4xl font-bold tracking-tight">
            00:{String(remaining).padStart(2, "0")}
          </div>
          <div className="mt-1 h-1.5 w-44 overflow-hidden rounded-full bg-zinc-200 dark:bg-white/[0.08]">
            <div
              className={cn("h-full transition-all duration-300", phase === "work" ? "bg-emerald-500" : "bg-sky-500")}
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <VelocityWidgetAction aria-label="Reset interval" onClick={reset} className="h-9 w-9">
            <RotateCcw className="h-4 w-4" />
          </VelocityWidgetAction>
          <VelocityWidgetAction aria-label="Skip phase" onClick={advance} className="h-9 w-9">
            <SkipForward className="h-4 w-4" />
          </VelocityWidgetAction>
          <VelocityWidgetAction
            aria-label={running ? "Pause" : "Start"}
            onClick={() => setRunning((v) => !v)}
            className="h-9 w-9 border-emerald-500/40 bg-emerald-500 text-zinc-950 hover:bg-emerald-400 dark:bg-emerald-500 dark:text-zinc-950"
          >
            {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-current" />}
          </VelocityWidgetAction>
        </div>
      </div>

      <div className="flex gap-1">
        {Array.from({ length: rounds }, (_, i) => (
          <div
            key={i}
            className={cn(
              "h-1 flex-1 rounded-full transition",
              i + 1 < round ? "bg-emerald-500" : i + 1 === round ? "bg-emerald-400/60" : "bg-zinc-200 dark:bg-white/[0.08]",
            )}
          />
        ))}
      </div>
    </VelocityWidget>
  )
}
