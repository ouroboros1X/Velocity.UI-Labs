"use client"

import * as React from "react"
import { Footprints } from "lucide-react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"

export interface StepCadenceCounterProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function StepCadenceCounter({ surface = "obsidian", className }: StepCadenceCounterProps) {
  const [steps, setSteps] = React.useState(8420)
  const goal = 10000
  const pct = Math.min(100, Math.round((steps / goal) * 100))
  const arcLen = 141.37
  const offset = arcLen * (1 - pct / 100)

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between text-[10px]">
        <span className="inline-flex items-center gap-1 font-semibold text-emerald-500">
          <Footprints className="h-3.5 w-3.5" />
          Steps
        </span>
        <span className="font-mono text-zinc-500">{pct}%</span>
      </div>

      <div className="relative mx-auto my-auto flex flex-col items-center">
        <svg viewBox="0 0 120 72" className="h-24 w-32">
          <path
            d="M 15 62 A 45 45 0 0 1 105 62"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.12"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M 15 62 A 45 45 0 0 1 105 62"
            fill="none"
            stroke="#10b981"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={arcLen}
            strokeDashoffset={offset}
            className="transition-all duration-300"
          />
        </svg>
        <div className="-mt-7 text-center">
          <div className="font-mono text-xl font-bold leading-none">{steps.toLocaleString()}</div>
          <div className="mt-0.5 text-[9px] text-zinc-500">of 10,000 goal</div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setSteps((s) => (s >= 10000 ? 6400 : Math.min(10000, s + 500)))}
        className="w-full rounded-full border border-black/[0.08] dark:border-white/[0.1] py-1 font-mono text-[10px] font-medium hover:bg-emerald-500/10 hover:text-emerald-500 transition"
      >
        +500 walk steps
      </button>
    </VelocityWidget>
  )
}
