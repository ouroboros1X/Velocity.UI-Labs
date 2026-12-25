"use client"

import * as React from "react"
import { VelocityWidget, useLiveClock, type VelocityWidgetSurface } from "../_core"

export interface ClassicAnalogClockProps {
  surface?: VelocityWidgetSurface
  timezone?: string
  label?: string
  className?: string
}

const ZONES = [
  { label: "Local", tz: undefined },
  { label: "London", tz: "Europe/London" },
  { label: "Tokyo", tz: "Asia/Tokyo" },
  { label: "New York", tz: "America/New_York" },
]

export function ClassicAnalogClock({ surface = "obsidian", timezone, label, className }: ClassicAnalogClockProps) {
  const [zoneIdx, setZoneIdx] = React.useState(0)
  const activeTz = timezone ?? ZONES[zoneIdx].tz
  const clock = useLiveClock(activeTz, false)

  const secDeg = clock.seconds * 6
  const minDeg = clock.minutes * 6 + clock.seconds * 0.1
  const hourDeg = (clock.hours % 12) * 30 + clock.minutes * 0.5

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <button
        type="button"
        onClick={() => setZoneIdx((i) => (i + 1) % ZONES.length)}
        className="flex h-full w-full flex-col items-center justify-between outline-none"
      >
        <div className="flex w-full items-center justify-between text-[10px]">
          <span className="font-semibold">{label ?? ZONES[zoneIdx].label}</span>
          <span className="font-mono text-zinc-500">{clock.ampm}</span>
        </div>

        <svg viewBox="0 0 120 120" className="h-32 w-32">
          <circle cx="60" cy="60" r="55" fill="none" stroke="currentColor" strokeOpacity="0.14" strokeWidth="1.5" />
          {Array.from({ length: 60 }, (_, i) => {
            const rad = (i * 6 * Math.PI) / 180
            const major = i % 5 === 0
            return (
              <line
                key={i}
                x1={60 + (major ? 48 : 51) * Math.sin(rad)}
                y1={60 - (major ? 48 : 51) * Math.cos(rad)}
                x2={60 + 53 * Math.sin(rad)}
                y2={60 - 53 * Math.cos(rad)}
                stroke="currentColor"
                strokeOpacity={major ? 0.65 : 0.22}
                strokeWidth={major ? 1.4 : 0.8}
              />
            )
          })}
          {Array.from({ length: 12 }, (_, idx) => {
            const num = idx === 0 ? 12 : idx
            const rad = (idx * 30 * Math.PI) / 180
            return (
              <text
                key={num}
                x={60 + 39 * Math.sin(rad)}
                y={60 - 39 * Math.cos(rad) + 3}
                textAnchor="middle"
                className="fill-current text-[8px] font-semibold opacity-80"
              >
                {num}
              </text>
            )
          })}
          <line
            x1="60"
            y1="60"
            x2={60 + 24 * Math.sin((hourDeg * Math.PI) / 180)}
            y2={60 - 24 * Math.cos((hourDeg * Math.PI) / 180)}
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <line
            x1="60"
            y1="60"
            x2={60 + 34 * Math.sin((minDeg * Math.PI) / 180)}
            y2={60 - 34 * Math.cos((minDeg * Math.PI) / 180)}
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <line
            x1="60"
            y1="60"
            x2={60 + 40 * Math.sin((secDeg * Math.PI) / 180)}
            y2={60 - 40 * Math.cos((secDeg * Math.PI) / 180)}
            stroke="#e11d48"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <circle cx="60" cy="60" r="2.8" fill="#e11d48" />
        </svg>

        <span className="font-mono text-[10px] text-zinc-500">{clock.formatted}</span>
      </button>
    </VelocityWidget>
  )
}
