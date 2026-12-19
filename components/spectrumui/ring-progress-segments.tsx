"use client"

import * as React from "react"

export interface RingSegment {
  label: string
  value: number
  color: string
}

export interface RingProgressSegmentsProps {
  segments?: RingSegment[]
  size?: number
  thickness?: number
  className?: string
}

const DEFAULT_SEGMENTS: RingSegment[] = [
  { label: "Components", value: 42, color: "#10b981" },
  { label: "Blocks", value: 28, color: "#3b82f6" },
  { label: "Tokens", value: 18, color: "#f59e0b" },
]

export function RingProgressSegments({
  segments = DEFAULT_SEGMENTS,
  size = 136,
  thickness = 12,
  className = "",
}: RingProgressSegmentsProps) {
  const [active, setActive] = React.useState<number | null>(null)
  const radius = (size - thickness) / 2
  const circumference = 2 * Math.PI * radius
  const total = segments.reduce((sum, s) => sum + s.value, 0)

  let offset = 0
  const arcs = segments.map((seg, i) => {
    const dash = (seg.value / 100) * circumference
    const currentOffset = offset
    offset += dash
    return { ...seg, dash, offset: currentOffset, index: i }
  })

  return (
    <div className={`inline-flex flex-wrap items-center gap-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 shadow-sm ${className}`}>
      <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={thickness}
            className="text-zinc-200 dark:text-zinc-800"
          />
          {arcs.map((arc) => (
            <circle
              key={arc.label}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={arc.color}
              strokeWidth={active === arc.index ? thickness + 2 : thickness}
              strokeLinecap="round"
              strokeDasharray={`${Math.max(arc.dash - 3, 0)} ${circumference}`}
              strokeDashoffset={-arc.offset}
              className="transition-all duration-200 cursor-pointer"
              onMouseEnter={() => setActive(arc.index)}
              onMouseLeave={() => setActive(null)}
            />
          ))}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-xl font-bold text-zinc-900 dark:text-zinc-100 tabular-nums">
            {active !== null ? `${segments[active].value}%` : `${total}%`}
          </span>
          <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
            {active !== null ? segments[active].label : "Allocated"}
          </span>
        </div>
      </div>
      <div className="grid gap-2 min-w-[130px]">
        {segments.map((seg, i) => (
          <button
            key={seg.label}
            type="button"
            onMouseEnter={() => setActive(i)}
            onMouseLeave={() => setActive(null)}
            className={`flex items-center justify-between gap-3 rounded-lg px-2.5 py-1.5 text-xs transition-colors ${
              active === i ? "bg-zinc-100 dark:bg-zinc-800" : "hover:bg-zinc-50 dark:hover:bg-zinc-900"
            }`}
          >
            <span className="flex items-center gap-2 text-zinc-700 dark:text-zinc-300">
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: seg.color }} />
              {seg.label}
            </span>
            <span className="font-mono font-semibold text-zinc-900 dark:text-zinc-100">{seg.value}%</span>
          </button>
        ))}
      </div>
    </div>
  )
}
