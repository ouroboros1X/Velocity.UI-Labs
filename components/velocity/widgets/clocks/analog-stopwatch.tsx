"use client"

import * as React from "react"
import { Play, Pause, RotateCcw } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, useStopwatch, type VelocityWidgetSurface } from "../_core"

export interface AnalogStopwatchProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function AnalogStopwatch({ surface = "obsidian", className }: AnalogStopwatchProps) {
  const sw = useStopwatch()
  const secDeg = ((sw.elapsedMs % 60000) / 60000) * 360

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="relative mx-auto my-auto flex h-36 w-36 items-center justify-center">
        <svg viewBox="0 0 140 140" className="h-36 w-36">
          <circle cx="70" cy="70" r="64" fill="none" stroke="currentColor" strokeOpacity="0.1" strokeWidth="1.5" />
          {Array.from({ length: 60 }, (_, i) => {
            const major = i % 5 === 0
            const angle = (i * 6 * Math.PI) / 180
            const r1 = major ? 56 : 59
            const r2 = 63
            return (
              <line
                key={i}
                x1={70 + r1 * Math.sin(angle)}
                y1={70 - r1 * Math.cos(angle)}
                x2={70 + r2 * Math.sin(angle)}
                y2={70 - r2 * Math.cos(angle)}
                stroke="currentColor"
                strokeOpacity={major ? 0.55 : 0.2}
                strokeWidth={major ? 1.5 : 1}
              />
            )
          })}
          {Array.from({ length: 12 }, (_, idx) => {
            const num = idx === 0 ? 12 : idx
            const angle = (idx * 30 * Math.PI) / 180
            return (
              <text
                key={num}
                x={70 + 46 * Math.sin(angle)}
                y={70 - 46 * Math.cos(angle) + 3}
                textAnchor="middle"
                className="fill-zinc-500 dark:fill-zinc-400 text-[8px] font-medium"
              >
                {num}
              </text>
            )
          })}
          <g transform={`rotate(${secDeg} 70 70)`}>
            <line x1="70" y1="80" x2="70" y2="16" stroke="#ef4444" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="70" cy="70" r="3.5" fill="#ef4444" />
          </g>
        </svg>
        <div className="pointer-events-none absolute bottom-8 rounded-full bg-zinc-100/90 dark:bg-white/[0.08] px-2 py-0.5 font-mono text-[11px] font-semibold">
          {sw.secondsDecimal}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <VelocityWidgetAction aria-label="Reset stopwatch" onClick={sw.reset} className="h-7 w-7">
          <RotateCcw className="h-3.5 w-3.5" />
        </VelocityWidgetAction>
        <span className="font-mono text-[10px] text-zinc-500">{sw.formatted}</span>
        <VelocityWidgetAction
          aria-label={sw.running ? "Pause stopwatch" : "Start stopwatch"}
          onClick={sw.toggle}
          className="h-7 w-7 border-emerald-500/40 bg-emerald-500 text-zinc-950 hover:bg-emerald-400 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400"
        >
          {sw.running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 fill-current" />}
        </VelocityWidgetAction>
      </div>
    </VelocityWidget>
  )
}
