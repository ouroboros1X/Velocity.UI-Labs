"use client"

import * as React from "react"
import { Crosshair } from "lucide-react"
import { VelocityWidget, VelocityWidgetBadge, type VelocityWidgetSurface } from "../_core"

const PROFILES = [
  { rank: "Radiant", winPct: 64, kd: "1.48", hs: "31%" },
  { rank: "Ascendant", winPct: 58, kd: "1.26", hs: "26%" },
]

export interface PlayerKdStatsProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function PlayerKdStats({ surface = "obsidian", className }: PlayerKdStatsProps) {
  const [idx, setIdx] = React.useState(0)
  const p = PROFILES[idx]
  const r = 30
  const c = 2 * Math.PI * r
  const offset = c * (1 - p.winPct / 100)

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between text-[10px]">
        <span className="inline-flex items-center gap-1 font-semibold">
          <Crosshair className="h-3 w-3 text-emerald-500" />
          Combat
        </span>
        <button type="button" onClick={() => setIdx((i) => (i + 1) % PROFILES.length)}>
          <VelocityWidgetBadge className="text-amber-400 border-amber-400/30 bg-amber-400/10">{p.rank}</VelocityWidgetBadge>
        </button>
      </div>

      <div className="relative mx-auto my-auto flex h-20 w-20 items-center justify-center">
        <svg viewBox="0 0 76 76" className="h-20 w-20 -rotate-90">
          <circle cx="38" cy="38" r={r} fill="none" stroke="currentColor" strokeOpacity="0.1" strokeWidth="6" />
          <circle
            cx="38"
            cy="38"
            r={r}
            fill="none"
            stroke="#10b981"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={offset}
            className="transition-all duration-300"
          />
        </svg>
        <div className="absolute text-center">
          <div className="font-mono text-base font-bold leading-none">{p.winPct}%</div>
          <div className="text-[8px] text-zinc-500">Win Rate</div>
        </div>
      </div>

      <div className="flex items-center justify-between font-mono text-[10px]">
        <span>K/D <strong>{p.kd}</strong></span>
        <span>HS% <strong>{p.hs}</strong></span>
      </div>
    </VelocityWidget>
  )
}
