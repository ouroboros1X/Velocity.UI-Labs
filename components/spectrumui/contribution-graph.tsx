"use client"

import * as React from "react"

export interface ContributionGraphProps extends React.HTMLAttributes<HTMLDivElement> {
  weeks?: number
  values?: number[]
  accentColor?: string
}

/** Compact GitHub-style contribution heatmap grid with interactive cell hover readout. */
export function ContributionGraph({
  weeks = 18,
  values,
  accentColor = "#10b981",
  className,
  ...props
}: ContributionGraphProps) {
  const [hovered, setHovered] = React.useState<{ idx: number; val: number } | null>(null)
  const cells = React.useMemo(() => {
    const total = weeks * 7
    return Array.from({ length: total }, (_, i) => {
      if (values && values[i] !== undefined) return values[i]
      return ((i * 17 + (i % 5) * 3) % 5)
    })
  }, [weeks, values])

  return (
    <div
      className={[
        "inline-flex flex-col gap-3 rounded-2xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-neutral-900 dark:text-neutral-100">Activity Matrix</span>
        <span className="font-mono text-[11px] text-neutral-500">
          {hovered ? `Day #${hovered.idx + 1}: ${hovered.val} commits` : `${weeks * 7} days`}
        </span>
      </div>

      <div
        className="grid gap-1"
        style={{ gridAutoFlow: "column", gridTemplateRows: "repeat(7, minmax(0, 1fr))" }}
      >
        {cells.map((val, idx) => (
          <div
            key={idx}
            onMouseEnter={() => setHovered({ idx, val })}
            onMouseLeave={() => setHovered(null)}
            className="size-3 rounded-[3px] transition-transform hover:scale-125"
            style={{
              backgroundColor: val === 0 ? "rgba(148,163,184,0.18)" : accentColor,
              opacity: val === 0 ? 1 : 0.25 + (val / 4) * 0.75,
            }}
          />
        ))}
      </div>
    </div>
  )
}
