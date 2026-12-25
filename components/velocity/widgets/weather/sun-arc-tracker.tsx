"use client"

import * as React from "react"
import { Sunrise, Sunset } from "lucide-react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"

export interface SunArcTrackerProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function SunArcTracker({ surface = "obsidian", className }: SunArcTrackerProps) {
  const [progress, setProgress] = React.useState(64)
  const rad = Math.PI * (1 - progress / 100)
  const cx = 140 + 100 * Math.cos(rad)
  const cy = 90 - 66 * Math.sin(rad)

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between text-xs">
        <span className="font-bold">Solar Trajectory</span>
        <span className="font-mono text-[10px] text-amber-500">10h 56m daylight</span>
      </div>

      <div className="my-auto space-y-1">
        <svg viewBox="0 0 280 100" className="h-24 w-full">
          <line x1="20" y1="90" x2="260" y2="90" stroke="currentColor" strokeOpacity="0.15" strokeDasharray="3 3" />
          <path d="M 40 90 Q 140 -26 240 90" fill="none" stroke="#f59e0b" strokeOpacity="0.35" strokeWidth="2.5" />
          <circle cx={cx} cy={cy} r="7" fill="#f59e0b" />
          <circle cx={cx} cy={cy} r="14" fill="#f59e0b" fillOpacity="0.2" />
        </svg>
        <input
          type="range"
          min={5}
          max={95}
          value={progress}
          onChange={(e) => setProgress(Number(e.target.value))}
          aria-label="Scrub sun arc"
          className="h-1 w-full cursor-pointer accent-amber-500"
        />
      </div>

      <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500">
        <span className="inline-flex items-center gap-1">
          <Sunrise className="h-3.5 w-3.5 text-amber-500" />
          06:48 AM
        </span>
        <span className="inline-flex items-center gap-1">
          <Sunset className="h-3.5 w-3.5 text-orange-500" />
          05:44 PM
        </span>
      </div>
    </VelocityWidget>
  )
}
