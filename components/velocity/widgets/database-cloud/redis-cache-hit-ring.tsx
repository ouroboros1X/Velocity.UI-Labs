"use client"

import * as React from "react"
import { Layers } from "lucide-react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"

export interface RedisCacheHitRingProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function RedisCacheHitRing({ surface = "obsidian", className }: RedisCacheHitRingProps) {
  const [hitRate, setHitRate] = React.useState(96.4)
  const r = 32
  const c = 2 * Math.PI * r
  const offset = c * (1 - hitRate / 100)

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between text-[10px]">
        <span className="inline-flex items-center gap-1 font-semibold text-rose-500">
          <Layers className="h-3.5 w-3.5" />
          Redis Cache
        </span>
        <span className="font-mono text-zinc-500">0 evicts</span>
      </div>

      <button
        type="button"
        onClick={() => setHitRate((v) => (v > 95 ? 93.8 : 96.4))}
        className="relative mx-auto my-auto flex h-24 w-24 items-center justify-center outline-none"
      >
        <svg viewBox="0 0 80 80" className="h-24 w-24 -rotate-90">
          <circle cx="40" cy="40" r={r} fill="none" stroke="currentColor" strokeOpacity="0.1" strokeWidth="6.5" />
          <circle
            cx="40"
            cy="40"
            r={r}
            fill="none"
            stroke="#10b981"
            strokeWidth="6.5"
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={offset}
          />
        </svg>
        <div className="absolute text-center">
          <div className="font-mono text-base font-bold leading-none">{hitRate}%</div>
          <div className="mt-0.5 text-[9px] text-zinc-500">Hit Rate</div>
        </div>
      </button>

      <div className="flex justify-between font-mono text-[10px] text-zinc-500">
        <span>Mem</span>
        <span>1.8 / 4.0 GB</span>
      </div>
    </VelocityWidget>
  )
}
