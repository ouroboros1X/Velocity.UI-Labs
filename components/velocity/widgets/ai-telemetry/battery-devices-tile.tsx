"use client"

import * as React from "react"
import { Zap } from "lucide-react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"

const INITIAL = [
  { name: "MacBook", level: 94, charging: true },
  { name: "Phone", level: 78, charging: false },
  { name: "Watch", level: 62, charging: false },
  { name: "Buds", level: 100, charging: true },
]

export interface BatteryDevicesTileProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function BatteryDevicesTile({ surface = "obsidian", className }: BatteryDevicesTileProps) {
  const [devices, setDevices] = React.useState(INITIAL)
  const r = 18
  const c = 2 * Math.PI * r

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="grid h-full grid-cols-2 grid-rows-2 gap-2">
        {devices.map((d, idx) => {
          const color = d.charging ? "#10b981" : d.level < 70 ? "#f59e0b" : "#38bdf8"
          return (
            <button
              key={d.name}
              type="button"
              onClick={() =>
                setDevices((prev) => prev.map((x, i) => (i === idx ? { ...x, charging: !x.charging } : x)))
              }
              className="flex flex-col items-center justify-center rounded-2xl border border-black/[0.06] dark:border-white/[0.07] bg-zinc-50/70 dark:bg-white/[0.03] p-1.5"
            >
              <div className="relative flex h-11 w-11 items-center justify-center">
                <svg viewBox="0 0 44 44" className="h-11 w-11 -rotate-90">
                  <circle cx="22" cy="22" r={r} fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="4" />
                  <circle
                    cx="22"
                    cy="22"
                    r={r}
                    fill="none"
                    stroke={color}
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray={c}
                    strokeDashoffset={c * (1 - d.level / 100)}
                  />
                </svg>
                <span className="absolute font-mono text-[10px] font-bold">{d.level}</span>
                {d.charging && <Zap className="absolute -right-0.5 -top-0.5 h-3 w-3 text-emerald-500 fill-current" />}
              </div>
              <span className="mt-0.5 text-[9px] font-medium text-zinc-500">{d.name}</span>
            </button>
          )
        })}
      </div>
    </VelocityWidget>
  )
}
