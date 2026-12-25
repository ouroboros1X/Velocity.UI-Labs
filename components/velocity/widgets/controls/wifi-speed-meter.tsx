"use client"

import * as React from "react"
import { Wifi, Play } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

export interface WifiSpeedMeterProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function WifiSpeedMeter({ surface = "obsidian", className }: WifiSpeedMeterProps) {
  const [testing, setTesting] = React.useState(false)
  const [down, setDown] = React.useState(842)
  const [up, setUp] = React.useState(618)
  const [ping, setPing] = React.useState(6)

  const runTest = () => {
    setTesting(true)
    window.setTimeout(() => {
      setDown((d) => 780 + ((d * 3) % 190))
      setUp((u) => 560 + ((u * 7) % 170))
      setPing((p) => 4 + ((p + 3) % 7))
      setTesting(false)
    }, 900)
  }

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between text-[10px]">
        <span className="inline-flex items-center gap-1 font-semibold text-emerald-500">
          <Wifi className="h-3.5 w-3.5" />
          Velocity Fiber
        </span>
        <span className="font-mono text-zinc-500">{ping}ms</span>
      </div>

      <div className="my-auto text-center">
        <div className="font-mono text-3xl font-bold tracking-tight">
          {testing ? "•••" : down}
        </div>
        <div className="text-[10px] font-medium text-zinc-500">Mbps Download</div>
        <div className="mt-2 flex justify-center gap-3 font-mono text-[10px] text-zinc-500">
          <span>↑ {up} Mbps</span>
          <span>6 GHz</span>
        </div>
      </div>

      <VelocityWidgetAction
        onClick={runTest}
        className={cn(
          "w-full gap-1.5 py-1.5 text-[11px] font-semibold",
          testing && "border-emerald-500/40 bg-emerald-500/15 text-emerald-500",
        )}
      >
        <Play className="h-3 w-3 fill-current" />
        {testing ? "Testing..." : "Run Speed Test"}
      </VelocityWidgetAction>
    </VelocityWidget>
  )
}
