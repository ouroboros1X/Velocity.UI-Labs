"use client"

import * as React from "react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"

const DIRECTIONS = [
  { dir: "NW", deg: 315, speed: 14, gust: 22 },
  { dir: "NE", deg: 45, speed: 19, gust: 28 },
  { dir: "SW", deg: 225, speed: 11, gust: 17 },
  { dir: "E", deg: 90, speed: 24, gust: 33 },
]

export interface WindCompassDialProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function WindCompassDial({ surface = "obsidian", className }: WindCompassDialProps) {
  const [idx, setIdx] = React.useState(0)
  const [unit, setUnit] = React.useState<"km/h" | "mph">("km/h")
  const w = DIRECTIONS[idx]
  const speed = unit === "km/h" ? w.speed : Math.round(w.speed * 0.621)

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between text-[10px]">
        <span className="font-semibold">Wind</span>
        <button
          type="button"
          onClick={() => setUnit((u) => (u === "km/h" ? "mph" : "km/h"))}
          className="font-mono text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
        >
          {unit}
        </button>
      </div>

      <button
        type="button"
        onClick={() => setIdx((i) => (i + 1) % DIRECTIONS.length)}
        title="Click to cycle wind vector"
        className="relative mx-auto my-auto flex h-28 w-28 items-center justify-center outline-none"
      >
        <svg viewBox="0 0 110 110" className="h-28 w-28">
          <circle cx="55" cy="55" r="46" fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="1.5" />
          <text x="55" y="16" textAnchor="middle" className="fill-rose-500 text-[8px] font-bold">N</text>
          <text x="95" y="58" textAnchor="middle" className="fill-zinc-400 text-[8px] font-semibold">E</text>
          <text x="55" y="99" textAnchor="middle" className="fill-zinc-400 text-[8px] font-semibold">S</text>
          <text x="15" y="58" textAnchor="middle" className="fill-zinc-400 text-[8px] font-semibold">W</text>
          <g transform={`rotate(${w.deg} 55 55)`} className="transition-transform duration-300">
            <line x1="55" y1="80" x2="55" y2="24" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />
            <polygon points="55,18 50,28 60,28" fill="#38bdf8" />
          </g>
          <circle cx="55" cy="55" r="16" className="fill-white dark:fill-[#0B0B0D]" stroke="currentColor" strokeOpacity="0.12" />
        </svg>
        <div className="pointer-events-none absolute text-center">
          <div className="font-mono text-xs font-bold leading-none">{speed}</div>
          <div className="text-[8px] text-zinc-500">{w.dir}</div>
        </div>
      </button>

      <div className="flex items-center justify-between text-[10px] text-zinc-500">
        <span>Direction {w.deg}°</span>
        <span>Gusts {unit === "km/h" ? w.gust : Math.round(w.gust * 0.621)}</span>
      </div>
    </VelocityWidget>
  )
}
