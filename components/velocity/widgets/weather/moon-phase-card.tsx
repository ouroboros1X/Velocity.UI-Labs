"use client"

import * as React from "react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"

const PHASES = [
  { name: "Waxing Gibbous", illum: 78, daysFull: 3, rx: 14 },
  { name: "Full Moon", illum: 100, daysFull: 0, rx: 32 },
  { name: "Last Quarter", illum: 50, daysFull: 21, rx: 0 },
  { name: "Waxing Crescent", illum: 26, daysFull: 10, rx: -18 },
]

export interface MoonPhaseCardProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function MoonPhaseCard({ surface = "obsidian", className }: MoonPhaseCardProps) {
  const [idx, setIdx] = React.useState(0)
  const phase = PHASES[idx]

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between text-[10px]">
        <span className="font-semibold text-indigo-400">Lunar Phase</span>
        <span className="font-mono text-zinc-500">{phase.illum}%</span>
      </div>

      <button
        type="button"
        onClick={() => setIdx((i) => (i + 1) % PHASES.length)}
        className="my-auto flex flex-col items-center gap-2 outline-none"
        title="Click to preview next lunar phase"
      >
        <svg viewBox="0 0 80 80" className="h-20 w-20">
          <defs>
            <clipPath id="velocity-moon-clip">
              <circle cx="40" cy="40" r="32" />
            </clipPath>
          </defs>
          <circle cx="40" cy="40" r="32" fill="#1e1b4b" />
          <g clipPath="url(#velocity-moon-clip)">
            <rect x={phase.rx < 0 ? 40 - phase.rx : 0} y="0" width="80" height="80" fill="#e2e8f0" />
            {phase.illum < 100 && (
              <ellipse cx="40" cy="40" rx={Math.abs(phase.rx)} ry="32" fill={phase.rx >= 0 ? "#e2e8f0" : "#1e1b4b"} />
            )}
          </g>
          <circle cx="40" cy="40" r="32" fill="none" stroke="currentColor" strokeOpacity="0.15" />
        </svg>
        <span className="text-xs font-semibold">{phase.name}</span>
      </button>

      <div className="text-center text-[10px] text-zinc-500">
        {phase.daysFull === 0 ? "Full Moon tonight" : `Next Full Moon in ${phase.daysFull}d`}
      </div>
    </VelocityWidget>
  )
}
