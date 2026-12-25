"use client"

import * as React from "react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"

const PROFILES = [
  { aqi: 48, label: "Good", pm25: "11.4", uv: 4, color: "#10b981" },
  { aqi: 82, label: "Moderate", pm25: "26.8", uv: 6, color: "#f59e0b" },
]

export interface AirQualityIndexProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function AirQualityIndex({ surface = "obsidian", className }: AirQualityIndexProps) {
  const [idx, setIdx] = React.useState(0)
  const p = PROFILES[idx]
  const arcLen = 141.37
  const offset = arcLen * (1 - Math.min(1, p.aqi / 150))

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between text-[10px]">
        <span className="font-semibold">Air Quality</span>
        <button type="button" onClick={() => setIdx((i) => (i + 1) % PROFILES.length)} className="font-mono font-semibold" style={{ color: p.color }}>
          {p.label}
        </button>
      </div>

      <div className="relative mx-auto my-auto flex flex-col items-center">
        <svg viewBox="0 0 120 72" className="h-24 w-32">
          <path d="M 15 62 A 45 45 0 0 1 105 62" fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="9" strokeLinecap="round" />
          <path
            d="M 15 62 A 45 45 0 0 1 105 62"
            fill="none"
            stroke={p.color}
            strokeWidth="9"
            strokeLinecap="round"
            strokeDasharray={arcLen}
            strokeDashoffset={offset}
            className="transition-all duration-300"
          />
        </svg>
        <div className="-mt-7 text-center">
          <div className="font-mono text-2xl font-bold leading-none">{p.aqi}</div>
          <div className="mt-0.5 text-[9px] text-zinc-500">AQI · {p.label}</div>
        </div>
      </div>

      <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500">
        <span>PM2.5 {p.pm25}</span>
        <span>UV {p.uv}</span>
      </div>
    </VelocityWidget>
  )
}
