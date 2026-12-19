"use client"

import * as React from "react"

export interface ParticleBarSeries {
  label: string
  values: { name: string; pct: number; color: string }[]
}

export interface ParticleChartProps extends React.HTMLAttributes<HTMLDivElement> {
  datasets?: ParticleBarSeries[]
}

const DEFAULT_SETS: ParticleBarSeries[] = [
  {
    label: "Q1 Load",
    values: [
      { name: "API", pct: 72, color: "#38bdf8" },
      { name: "Edge", pct: 88, color: "#a855f7" },
      { name: "Cache", pct: 64, color: "#34d399" },
      { name: "Queue", pct: 48, color: "#f59e0b" },
    ],
  },
  {
    label: "Q2 Peak",
    values: [
      { name: "API", pct: 92, color: "#38bdf8" },
      { name: "Edge", pct: 68, color: "#a855f7" },
      { name: "Cache", pct: 84, color: "#34d399" },
      { name: "Queue", pct: 76, color: "#f59e0b" },
    ],
  },
]

/** Glass-tube particle bar chart filling vertical columns with suspended glowing grains when switching datasets. */
export function ParticleChart({ datasets = DEFAULT_SETS, className, ...props }: ParticleChartProps) {
  const [setIdx, setSetIdx] = React.useState(0)
  const current = datasets[setIdx] ?? datasets[0]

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
      <div className="flex items-center justify-between gap-2 pb-4">
        <span className="text-xs font-semibold text-neutral-900 dark:text-neutral-100">Particle Telemetry Tubes</span>
        <div className="flex gap-1">
          {datasets.map((ds, idx) => (
            <button
              key={ds.label}
              type="button"
              onClick={() => setSetIdx(idx)}
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium transition ${
                setIdx === idx
                  ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900"
                  : "border border-neutral-200 text-neutral-500 dark:border-neutral-800"
              }`}
            >
              {ds.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3">
        {current.values.map((bar) => (
          <div key={bar.name} className="flex flex-col items-center gap-2">
            <div className="relative flex h-36 w-12 items-end overflow-hidden rounded-full border border-neutral-200 bg-neutral-100 p-1 dark:border-neutral-800 dark:bg-neutral-900">
              <div
                className="w-full rounded-full transition-all duration-500"
                style={{
                  height: `${bar.pct}%`,
                  background: `radial-gradient(circle, rgba(255,255,255,0.45) 1px, transparent 1.5px), ${bar.color}`,
                  backgroundSize: "6px 6px, 100% 100%",
                }}
              />
            </div>
            <div className="text-center">
              <span className="block font-mono text-xs font-bold text-neutral-900 dark:text-neutral-100">
                {bar.pct}%
              </span>
              <span className="text-[10px] text-neutral-500">{bar.name}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
