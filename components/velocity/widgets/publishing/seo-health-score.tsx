"use client"

import * as React from "react"
import { Gauge, RefreshCw } from "lucide-react"
import {
  VelocityWidget,
  VelocityWidgetAction,
  type VelocityWidgetSurface,
} from "../_core"
import { cn } from "@/lib/utils"

const PRESETS = [
  [
    { label: "Perf", score: 99 },
    { label: "SEO", score: 100 },
    { label: "A11y", score: 98 },
    { label: "BP", score: 100 },
  ],
  [
    { label: "Perf", score: 97 },
    { label: "SEO", score: 100 },
    { label: "A11y", score: 100 },
    { label: "BP", score: 96 },
  ],
]

export interface SeoHealthScoreProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function SeoHealthScore({
  surface = "obsidian",
  className,
}: SeoHealthScoreProps) {
  const [idx, setIdx] = React.useState(0)
  const metrics = PRESETS[idx]
  const radius = 16
  const circ = 2 * Math.PI * radius

  return (
    <VelocityWidget
      size="sm"
      surface={surface}
      className={cn("p-3.5 justify-between", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Gauge className="size-3.5 text-emerald-400" />
          <span className="text-[11px] font-medium text-neutral-400">
            Audit Score
          </span>
        </div>
        <VelocityWidgetAction
          aria-label="Run audit snapshot"
          className="size-6"
          onClick={() => setIdx((i) => (i + 1) % PRESETS.length)}
        >
          <RefreshCw className="size-3" />
        </VelocityWidgetAction>
      </div>

      <div className="grid grid-cols-2 gap-x-2 gap-y-2.5 my-auto">
        {metrics.map((m) => {
          const offset = circ - (m.score / 100) * circ
          return (
            <div key={m.label} className="flex items-center gap-2">
              <div className="relative size-10 shrink-0 flex items-center justify-center">
                <svg className="size-full -rotate-90" viewBox="0 0 40 40" aria-hidden="true">
                  <circle
                    cx="20"
                    cy="20"
                    r={radius}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    className="text-neutral-200 dark:text-white/10"
                  />
                  <circle
                    cx="20"
                    cy="20"
                    r={radius}
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeDasharray={circ}
                    strokeDashoffset={offset}
                    className="transition-all duration-300"
                  />
                </svg>
                <span className="absolute text-[10px] font-semibold tabular-nums text-neutral-900 dark:text-white">
                  {m.score}
                </span>
              </div>
              <span className="text-[11px] font-medium text-neutral-500 dark:text-neutral-300">
                {m.label}
              </span>
            </div>
          )
        })}
      </div>

      <div className="text-[10px] text-neutral-400 truncate">
        velocity-ui-labs.vercel.app
      </div>
    </VelocityWidget>
  )
}
