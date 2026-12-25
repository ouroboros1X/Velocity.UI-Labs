"use client"

import * as React from "react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"

export interface SystemResourcesGaugesProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function SystemResourcesGauges({ surface = "obsidian", className }: SystemResourcesGaugesProps) {
  const [vals, setVals] = React.useState({ cpu: 38, ram: 64, gpu: 29 })

  React.useEffect(() => {
    const id = window.setInterval(() => {
      setVals((v) => ({
        cpu: 24 + ((v.cpu * 5 + 7) % 54),
        ram: 54 + ((v.ram * 3 + 5) % 28),
        gpu: 18 + ((v.gpu * 7 + 3) % 62),
      }))
    }, 1800)
    return () => window.clearInterval(id)
  }, [])

  const items = [
    { label: "CPU", val: vals.cpu, color: "#10b981" },
    { label: "RAM", val: vals.ram, color: "#38bdf8" },
    { label: "GPU", val: vals.gpu, color: "#a855f7" },
  ]
  const r = 30
  const c = 2 * Math.PI * r

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between text-xs">
        <span className="font-bold">System Resources</span>
        <span className="font-mono text-[10px] text-emerald-500">Telemetry Live</span>
      </div>

      <div className="my-auto grid grid-cols-3 gap-3 pt-1">
        {items.map((item) => (
          <div key={item.label} className="relative flex flex-col items-center">
            <svg viewBox="0 0 76 76" className="h-20 w-20 -rotate-90">
              <circle cx="38" cy="38" r={r} fill="none" stroke="currentColor" strokeOpacity="0.1" strokeWidth="6" />
              <circle
                cx="38"
                cy="38"
                r={r}
                fill="none"
                stroke={item.color}
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={c}
                strokeDashoffset={c * (1 - item.val / 100)}
                className="transition-all duration-500"
              />
            </svg>
            <div className="pointer-events-none absolute top-5 text-center">
              <div className="font-mono text-sm font-bold">{item.val}%</div>
              <div className="text-[9px] text-zinc-500">{item.label}</div>
            </div>
          </div>
        ))}
      </div>
    </VelocityWidget>
  )
}
