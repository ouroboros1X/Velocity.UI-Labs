"use client"

import * as React from "react"
import { Sunrise, Sunset } from "lucide-react"
import { VelocityWidget, VelocityWidgetBadge, type VelocityWidgetSurface } from "../_core"

export interface UvSunArcWidgetProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function UvSunArcWidget({ surface = "obsidian", className }: UvSunArcWidgetProps) {
  const [hourPct, setHourPct] = React.useState(62)
  const rad = Math.PI * (1 - hourPct / 100)
  const cx = 140 + 100 * Math.cos(rad)
  const cy = 92 - 68 * Math.sin(rad)
  const uv = Math.max(1, Math.round(Math.sin((hourPct / 100) * Math.PI) * 9))

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-bold">Solar &amp; UV Index</span>
          <div className="text-[10px] text-zinc-500">Click horizon slider to scrub daylight</div>
        </div>
        <VelocityWidgetBadge className="border-amber-500/30 bg-amber-500/10 text-amber-500 font-mono">
          UV {uv} · {uv >= 6 ? "High" : uv >= 3 ? "Moderate" : "Low"}
        </VelocityWidgetBadge>
      </div>

      <div className="my-auto flex flex-col items-center">
        <svg viewBox="0 0 280 105" className="h-24 w-full">
          <line x1="20" y1="92" x2="260" y2="92" stroke="currentColor" strokeOpacity="0.15" strokeDasharray="3 3" />
          <path d="M 40 92 Q 140 -28 240 92" fill="none" stroke="#f59e0b" strokeOpacity="0.3" strokeWidth="2.5" />
          <circle cx={cx} cy={cy} r="7" fill="#f59e0b" />
          <circle cx={cx} cy={cy} r="13" fill="#f59e0b" fillOpacity="0.2" />
        </svg>
        <input
          type="range"
          min={5}
          max={95}
          value={hourPct}
          onChange={(e) => setHourPct(Number(e.target.value))}
          aria-label="Scrub solar position"
          className="h-1 w-full accent-amber-500 cursor-pointer"
        />
      </div>

      <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500">
        <span className="inline-flex items-center gap-1">
          <Sunrise className="h-3 w-3 text-amber-500" /> 06:08 AM
        </span>
        <span className="inline-flex items-center gap-1">
          <Sunset className="h-3 w-3 text-orange-500" /> 06:34 PM
        </span>
      </div>
    </VelocityWidget>
  )
}
