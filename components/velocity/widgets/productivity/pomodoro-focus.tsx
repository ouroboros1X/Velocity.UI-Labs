"use client"

import * as React from "react"
import { Play, Pause, RotateCcw } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, useCountdown, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

type FocusMode = "focus" | "short" | "long"

const DURATIONS: Record<FocusMode, { label: string; seconds: number; color: string }> = {
  focus: { label: "Focus", seconds: 25 * 60, color: "#10b981" },
  short: { label: "Short", seconds: 5 * 60, color: "#38bdf8" },
  long: { label: "Long", seconds: 15 * 60, color: "#a855f7" },
}

export interface PomodoroFocusProps {
  size?: "sm" | "md"
  surface?: VelocityWidgetSurface
  className?: string
}

export function PomodoroFocus({ size = "md", surface = "obsidian", className }: PomodoroFocusProps) {
  const [mode, setMode] = React.useState<FocusMode>("focus")
  const [sessions, setSessions] = React.useState(2)
  const timer = useCountdown(DURATIONS.focus.seconds, () => {
    if (mode === "focus") setSessions((s) => Math.min(4, s + 1))
  })

  const switchMode = (next: FocusMode) => {
    setMode(next)
    timer.reset(DURATIONS[next].seconds)
  }

  const radius = 34
  const circ = 2 * Math.PI * radius
  const dashOffset = circ * (1 - timer.progress)
  const activeColor = DURATIONS[mode].color

  return (
    <VelocityWidget size={size} surface={surface} className={className}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex rounded-full border border-black/[0.08] dark:border-white/[0.08] p-0.5 text-[10px]">
          {(Object.keys(DURATIONS) as FocusMode[]).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => switchMode(k)}
              className={cn(
                "rounded-full px-2 py-0.5 font-medium transition",
                mode === k ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-950" : "text-zinc-500",
              )}
            >
              {DURATIONS[k].label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1" title="Completed sessions">
          {[0, 1, 2, 3].map((idx) => (
            <span
              key={idx}
              className={cn(
                "h-1.5 w-1.5 rounded-full transition",
                idx < sessions ? "bg-emerald-500" : "bg-zinc-300 dark:bg-zinc-700",
              )}
            />
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 my-auto">
        <div className="relative flex h-20 w-20 shrink-0 items-center justify-center">
          <svg className="h-20 w-20 -rotate-90" viewBox="0 0 80 80">
            <circle cx="40" cy="40" r={radius} fill="none" stroke="currentColor" strokeOpacity="0.1" strokeWidth="6" />
            <circle
              cx="40"
              cy="40"
              r={radius}
              fill="none"
              stroke={activeColor}
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={circ}
              strokeDashoffset={dashOffset}
              className="transition-all duration-300"
            />
          </svg>
          <span className="absolute font-mono text-sm font-bold tracking-tight">{timer.formatted}</span>
        </div>

        <div className={cn("flex flex-col gap-2", size === "sm" && "items-end")}>
          {size === "md" && (
            <div className="text-left">
              <div className="text-xs font-semibold">{DURATIONS[mode].label} Session</div>
              <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                {timer.running ? "Deep work active" : "Ready when you are"}
              </div>
            </div>
          )}
          <div className="flex items-center gap-2">
            <VelocityWidgetAction aria-label="Reset timer" onClick={() => timer.reset()} className="h-8 w-8">
              <RotateCcw className="h-3.5 w-3.5" />
            </VelocityWidgetAction>
            <VelocityWidgetAction
              aria-label={timer.running ? "Pause timer" : "Start timer"}
              onClick={timer.toggle}
              className="h-8 w-8 border-emerald-500/40 bg-emerald-500 text-zinc-950 hover:bg-emerald-400 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400"
            >
              {timer.running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 fill-current" />}
            </VelocityWidgetAction>
          </div>
        </div>
      </div>
    </VelocityWidget>
  )
}
