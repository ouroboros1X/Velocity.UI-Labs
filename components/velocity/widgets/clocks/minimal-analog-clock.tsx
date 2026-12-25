"use client"

import * as React from "react"
import { VelocityWidget, useLiveClock, type VelocityWidgetSurface } from "../_core"

export interface MinimalAnalogClockProps {
  surface?: VelocityWidgetSurface
  timezone?: string
  smoothSeconds?: boolean
  className?: string
}

export function MinimalAnalogClock({
  surface = "obsidian",
  timezone,
  smoothSeconds = true,
  className,
}: MinimalAnalogClockProps) {
  const [smooth, setSmooth] = React.useState(smoothSeconds)
  const clock = useLiveClock(timezone, smooth)

  const sec = clock.seconds + (smooth ? clock.milliseconds / 1000 : 0)
  const secDeg = sec * 6
  const minDeg = clock.minutes * 6 + sec * 0.1
  const hourDeg = (clock.hours % 12) * 30 + clock.minutes * 0.5

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <button
        type="button"
        onClick={() => setSmooth((s) => !s)}
        title="Click to toggle sweep or tick motion"
        className="flex h-full w-full flex-col items-center justify-center gap-1 outline-none"
      >
        <svg viewBox="0 0 120 120" className="h-36 w-36">
          <circle cx="60" cy="60" r="54" fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="1.5" />
          {[0, 3, 6, 9].map((q) => {
            const rad = (q * 30 * Math.PI) / 180
            return (
              <line
                key={q}
                x1={60 + 46 * Math.sin(rad)}
                y1={60 - 46 * Math.cos(rad)}
                x2={60 + 51 * Math.sin(rad)}
                y2={60 - 51 * Math.cos(rad)}
                stroke="currentColor"
                strokeOpacity="0.5"
                strokeWidth="2"
                strokeLinecap="round"
              />
            )
          })}
          <line
            x1="60"
            y1="60"
            x2={60 + 28 * Math.sin((hourDeg * Math.PI) / 180)}
            y2={60 - 28 * Math.cos((hourDeg * Math.PI) / 180)}
            stroke="currentColor"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <line
            x1="60"
            y1="60"
            x2={60 + 40 * Math.sin((minDeg * Math.PI) / 180)}
            y2={60 - 40 * Math.cos((minDeg * Math.PI) / 180)}
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <line
            x1={60 - 8 * Math.sin((secDeg * Math.PI) / 180)}
            y1={60 + 8 * Math.cos((secDeg * Math.PI) / 180)}
            x2={60 + 45 * Math.sin((secDeg * Math.PI) / 180)}
            y2={60 - 45 * Math.cos((secDeg * Math.PI) / 180)}
            stroke="#e11d48"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <circle cx="60" cy="60" r="3" fill="#e11d48" />
        </svg>
        <span className="text-[10px] font-medium text-zinc-500">
          {smooth ? "Sweep" : "Quartz Tick"}
        </span>
      </button>
    </VelocityWidget>
  )
}
