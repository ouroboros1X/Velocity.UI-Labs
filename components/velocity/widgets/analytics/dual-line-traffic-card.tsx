"use client"

import * as React from "react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"

const DATA = [
  { month: "Jan", desktop: 210, mobile: 140 },
  { month: "Feb", desktop: 245, mobile: 175 },
  { month: "Mar", desktop: 230, mobile: 190 },
  { month: "Apr", desktop: 278, mobile: 168 },
  { month: "May", desktop: 305, mobile: 200 },
]

export interface DualLineTrafficCardProps {
  surface?: VelocityWidgetSurface
  domain?: string
  className?: string
}

export function DualLineTrafficCard({
  surface = "obsidian",
  domain = "velocityui.dev",
  className,
}: DualLineTrafficCardProps) {
  const [hovered, setHovered] = React.useState<number>(4)
  const active = DATA[hovered]
  const mapX = (i: number) => 12 + i * 39
  const mapY = (v: number) => 68 - ((v - 100) / 230) * 56

  const dPath = DATA.map((d, i) => `${i === 0 ? "M" : "L"} ${mapX(i)} ${mapY(d.desktop)}`).join(" ")
  const mPath = DATA.map((d, i) => `${i === 0 ? "M" : "L"} ${mapX(i)} ${mapY(d.mobile)}`).join(" ")

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="space-y-1">
        <div className="truncate text-xs font-bold">{domain}</div>
        <div className="flex items-center gap-3 text-[10px]">
          <span className="inline-flex items-center gap-1 font-mono">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Desktop {active.desktop}
          </span>
          <span className="inline-flex items-center gap-1 font-mono">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
            Mobile {active.mobile}
          </span>
        </div>
      </div>

      <svg viewBox="0 0 180 76" className="my-auto h-20 w-full overflow-visible">
        <path d={dPath} fill="none" stroke="#10b981" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d={mPath} fill="none" stroke="#f43f5e" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        {DATA.map((d, i) => (
          <g key={d.month} onMouseEnter={() => setHovered(i)} onClick={() => setHovered(i)} className="cursor-pointer">
            <rect x={mapX(i) - 16} y="0" width="32" height="76" fill="transparent" />
            <circle cx={mapX(i)} cy={mapY(d.desktop)} r={hovered === i ? 4 : 2.5} fill="#10b981" />
            <circle cx={mapX(i)} cy={mapY(d.mobile)} r={hovered === i ? 4 : 2.5} fill="#f43f5e" />
          </g>
        ))}
      </svg>

      <div className="flex justify-between font-mono text-[9px] text-zinc-500">
        {DATA.map((d, i) => (
          <span key={d.month} className={hovered === i ? "font-bold text-zinc-900 dark:text-white" : ""}>
            {d.month}
          </span>
        ))}
      </div>
    </VelocityWidget>
  )
}
