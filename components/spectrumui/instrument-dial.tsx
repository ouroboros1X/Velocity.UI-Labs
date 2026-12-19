"use client"

import * as React from "react"

export interface InstrumentDialProps extends React.HTMLAttributes<HTMLDivElement> {
  label: string
  value: number
  max?: number
  unit?: string
  accentColor?: string
  size?: number
}

/** Precision hairline SVG gauge dial with calibrated tick marks and sweeping mechanical needle. */
export function InstrumentDial({
  label,
  value,
  max = 100,
  unit = "%",
  accentColor = "#38bdf8",
  size = 180,
  className,
  ...props
}: InstrumentDialProps) {
  const ratio = Math.max(0, Math.min(1, value / Math.max(1, max)))
  const startDeg = -135
  const sweepDeg = 270
  const needleDeg = startDeg + ratio * sweepDeg
  const ticks = 24

  return (
    <div
      className={[
        "inline-flex flex-col items-center rounded-2xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <svg width={size} height={size * 0.85} viewBox="0 0 180 155" className="overflow-visible">
        <g transform="translate(90, 92)">
          {Array.from({ length: ticks + 1 }, (_, i) => {
            const deg = startDeg + (i / ticks) * sweepDeg
            const isMajor = i % 6 === 0
            const active = i / ticks <= ratio
            return (
              <line
                key={i}
                x1={0}
                y1={-62}
                x2={0}
                y2={isMajor ? -74 : -68}
                stroke={active ? accentColor : "currentColor"}
                strokeOpacity={active ? 0.95 : 0.22}
                strokeWidth={isMajor ? 2 : 1}
                transform={`rotate(${deg})`}
              />
            )
          })}

          {/* Mechanical needle */}
          <g
            style={{
              transform: `rotate(${needleDeg}deg)`,
              transition: "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <line x1={0} y1={10} x2={0} y2={-56} stroke={accentColor} strokeWidth={2.2} strokeLinecap="round" />
            <circle cx={0} cy={0} r={4.5} fill={accentColor} />
          </g>
        </g>
      </svg>
      <div className="-mt-4 text-center">
        <div className="font-mono text-xl font-bold text-neutral-900 dark:text-neutral-100">
          {value}
          <span className="ml-0.5 text-xs font-normal text-neutral-500">{unit}</span>
        </div>
        <p className="mt-0.5 text-[11px] font-medium uppercase tracking-wider text-neutral-500">{label}</p>
      </div>
    </div>
  )
}
