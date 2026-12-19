"use client"

import * as React from "react"

export interface UsageSegment {
  label: string
  value: number
  color: string
}

export interface UsageMeterCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  totalLimit?: number
  unit?: string
  segments?: UsageSegment[]
}

const DEFAULT_SEGMENTS: UsageSegment[] = [
  { label: "Compute", value: 42, color: "#38bdf8" },
  { label: "Bandwidth", value: 24, color: "#a855f7" },
  { label: "Storage", value: 14, color: "#34d399" },
]

/** Multi-segment hardware and API quota breakdown meter with interactive segment highlight and percentage readout. */
export function UsageMeterCard({
  title = "Monthly Workspace Quota",
  totalLimit = 100,
  unit = "GB",
  segments = DEFAULT_SEGMENTS,
  className,
  ...props
}: UsageMeterCardProps) {
  const [hovered, setHovered] = React.useState<string | null>(null)
  const used = segments.reduce((acc, s) => acc + s.value, 0)
  const pct = Math.min(100, Math.round((used / Math.max(1, totalLimit)) * 100))

  return (
    <div
      className={[
        "mx-auto w-full max-w-md rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="text-xs font-semibold text-neutral-900 dark:text-neutral-100">{title}</h3>
        <span className="font-mono text-xs font-bold text-neutral-900 dark:text-neutral-100">
          {used} / {totalLimit} {unit} ({pct}%)
        </span>
      </div>

      <div className="mt-3 flex h-3 w-full overflow-hidden rounded-full bg-neutral-100 dark:bg-neutral-900">
        {segments.map((seg) => {
          const w = (seg.value / Math.max(1, totalLimit)) * 100
          const dimmed = hovered !== null && hovered !== seg.label
          return (
            <div
              key={seg.label}
              onMouseEnter={() => setHovered(seg.label)}
              onMouseLeave={() => setHovered(null)}
              style={{
                width: `${w}%`,
                backgroundColor: seg.color,
                opacity: dimmed ? 0.35 : 1,
              }}
              className="h-full transition-opacity duration-150"
              title={`${seg.label}: ${seg.value} ${unit}`}
            />
          )
        })}
      </div>

      <div className="mt-3.5 flex flex-wrap gap-3">
        {segments.map((seg) => (
          <button
            key={seg.label}
            type="button"
            onMouseEnter={() => setHovered(seg.label)}
            onMouseLeave={() => setHovered(null)}
            className="inline-flex items-center gap-1.5 text-[11px] text-neutral-600 dark:text-neutral-400"
          >
            <span className="size-2 rounded-full" style={{ backgroundColor: seg.color }} />
            <span>{seg.label}</span>
            <strong className="font-mono text-neutral-900 dark:text-neutral-100">
              {seg.value}
              {unit}
            </strong>
          </button>
        ))}
      </div>
    </div>
  )
}
