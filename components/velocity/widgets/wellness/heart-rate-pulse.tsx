"use client"

import * as React from "react"
import { Heart } from "lucide-react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"

export interface HeartRatePulseProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function HeartRatePulse({ surface = "obsidian", className }: HeartRatePulseProps) {
  const [bpm, setBpm] = React.useState(68)
  const ecgPath = "M0 24 L18 24 L24 18 L30 28 L36 6 L42 38 L48 20 L54 24 L76 24 L82 18 L88 28 L94 8 L100 36 L106 20 L112 24 L140 24"

  React.useEffect(() => {
    const id = window.setInterval(() => {
      setBpm((b) => 65 + ((b * 3 + 2) % 8))
    }, 1500)
    return () => window.clearInterval(id)
  }, [])

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between text-[10px]">
        <span className="inline-flex items-center gap-1 font-semibold text-rose-500">
          <Heart className="h-3.5 w-3.5 fill-current animate-pulse" />
          Heart Rate
        </span>
        <span className="font-mono text-zinc-500">Resting 62</span>
      </div>

      <div className="my-auto">
        <div className="flex items-baseline gap-1 font-mono">
          <span className="text-4xl font-bold tracking-tight">{bpm}</span>
          <span className="text-xs font-semibold text-rose-500">BPM</span>
        </div>
        <svg viewBox="0 0 140 42" className="mt-2 h-11 w-full overflow-visible">
          <path d={ecgPath} fill="none" stroke="#f43f5e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      <div className="flex items-center justify-between text-[10px] text-zinc-500">
        <span>Sinus Rhythm</span>
        <span className="font-mono">Live</span>
      </div>
    </VelocityWidget>
  )
}
