"use client"

import * as React from "react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"

const HEADINGS = [
  { deg: 245, dir: "WSW", elev: "312m" },
  { deg: 15, dir: "NNE", elev: "340m" },
  { deg: 120, dir: "ESE", elev: "298m" },
  { deg: 310, dir: "NW", elev: "365m" },
]

export interface DistanceCompassTileProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function DistanceCompassTile({ surface = "obsidian", className }: DistanceCompassTileProps) {
  const [idx, setIdx] = React.useState(0)
  const h = HEADINGS[idx]

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between text-[10px]">
        <span className="font-semibold">Compass</span>
        <span className="font-mono text-zinc-500">Elev {h.elev}</span>
      </div>

      <button
        type="button"
        onClick={() => setIdx((i) => (i + 1) % HEADINGS.length)}
        title="Click to rotate heading"
        className="relative mx-auto my-auto flex h-28 w-28 items-center justify-center outline-none"
      >
        <svg viewBox="0 0 110 110" className="h-28 w-28">
          <circle cx="55" cy="55" r="46" fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="1.5" />
          <text x="55" y="16" textAnchor="middle" className="fill-rose-500 text-[8px] font-bold">N</text>
          <text x="96" y="58" textAnchor="middle" className="fill-zinc-400 text-[8px] font-semibold">E</text>
          <text x="55" y="100" textAnchor="middle" className="fill-zinc-400 text-[8px] font-semibold">S</text>
          <text x="14" y="58" textAnchor="middle" className="fill-zinc-400 text-[8px] font-semibold">W</text>
          <g transform={`rotate(${h.deg} 55 55)`} className="transition-transform duration-500">
            <polygon points="55,19 50,55 60,55" fill="#e11d48" />
            <polygon points="55,91 50,55 60,55" fill="currentColor" fillOpacity="0.3" />
          </g>
        </svg>
      </button>

      <div className="text-center font-mono text-xs font-bold">
        {h.deg}° {h.dir}
      </div>
    </VelocityWidget>
  )
}
