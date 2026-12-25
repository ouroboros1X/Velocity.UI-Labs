"use client"

import * as React from "react"
import { Clock, Flame } from "lucide-react"
import {
  VelocityWidget,
  VelocityWidgetBadge,
  type VelocityWidgetSurface,
} from "../_core"
import { cn } from "@/lib/utils"

const PROTOCOLS = [
  { label: "16:8", fastHours: 16, elapsed: 13.5 },
  { label: "18:6", fastHours: 18, elapsed: 14.2 },
  { label: "20:4", fastHours: 20, elapsed: 15.8 },
]

export interface FastingWindowRingProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function FastingWindowRing({
  surface = "obsidian",
  className,
}: FastingWindowRingProps) {
  const [idx, setIdx] = React.useState(0)
  const [active, setActive] = React.useState(true)
  const proto = PROTOCOLS[idx]
  const pct = Math.min(1, proto.elapsed / proto.fastHours)

  const radius = 31
  const circ = 2 * Math.PI * radius
  const dashOffset = circ * (1 - pct)

  return (
    <VelocityWidget
      size="sm"
      surface={surface}
      className={cn("p-3.5 justify-between", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Clock className="size-3.5 text-emerald-400" />
          <span className="text-[11px] font-medium text-neutral-400">
            Fasting
          </span>
        </div>
        <button
          type="button"
          onClick={() => setIdx((i) => (i + 1) % PROTOCOLS.length)}
          className="rounded-md bg-black/[0.06] dark:bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold tabular-nums text-neutral-700 dark:text-neutral-200"
        >
          {proto.label}
        </button>
      </div>

      <div className="flex items-center justify-center my-auto">
        <div className="relative size-[80px] flex items-center justify-center">
          <svg className="size-full -rotate-90" viewBox="0 0 80 80" aria-hidden="true">
            <circle
              cx="40"
              cy="40"
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeWidth="6"
              className="text-neutral-200 dark:text-white/10"
            />
            <circle
              cx="40"
              cy="40"
              r={radius}
              fill="none"
              stroke={active ? "#10b981" : "#6b7280"}
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={circ}
              strokeDashoffset={dashOffset}
              className="transition-all duration-300"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center tabular-nums">
            <span className="text-sm font-semibold text-neutral-900 dark:text-white">
              {proto.elapsed}h
            </span>
            <span className="text-[9px] text-neutral-400">
              of {proto.fastHours}h
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-[10px]">
        <button
          type="button"
          onClick={() => setActive((a) => !a)}
          className="font-medium text-neutral-400 hover:text-neutral-200"
        >
          {active ? "Pause" : "Resume"}
        </button>
        <VelocityWidgetBadge
          className={
            active
              ? "text-emerald-400 border-emerald-500/25 bg-emerald-500/10"
              : "text-neutral-400 border-neutral-500/25 bg-neutral-500/10"
          }
        >
          <Flame className="size-2.5" />
          {active ? "Fat Burn" : "Paused"}
        </VelocityWidgetBadge>
      </div>
    </VelocityWidget>
  )
}
