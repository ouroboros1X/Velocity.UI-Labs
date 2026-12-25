"use client"

import * as React from "react"
import { Laptop, Headphones, Smartphone, Watch, Zap } from "lucide-react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const INITIAL_DEVICES = [
  { id: "mac", name: "MacBook Pro", level: 84, charging: true, Icon: Laptop },
  { id: "buds", name: "Velocity Buds", level: 62, charging: false, Icon: Headphones },
  { id: "phone", name: "Pocket Phone", level: 48, charging: true, Icon: Smartphone },
  { id: "watch", name: "Chrono Watch", level: 21, charging: false, Icon: Watch },
]

export interface BatteryDevicesStackProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function BatteryDevicesStack({ surface = "obsidian", className }: BatteryDevicesStackProps) {
  const [devices, setDevices] = React.useState(INITIAL_DEVICES)

  const toggleCharge = (id: string) => {
    setDevices((prev) =>
      prev.map((d) => (d.id === id ? { ...d, charging: !d.charging } : d)),
    )
  }

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold">Device Power</span>
        <span className="text-[10px] text-zinc-500">Click device to toggle charge</span>
      </div>

      <div className="my-auto grid grid-cols-4 gap-2 pt-2">
        {devices.map(({ id, name, level, charging, Icon }) => {
          const barColor = level <= 25 ? "bg-rose-500" : charging ? "bg-emerald-500" : "bg-sky-500"
          return (
            <button
              key={id}
              type="button"
              onClick={() => toggleCharge(id)}
              className="flex flex-col justify-between rounded-2xl border border-black/[0.06] dark:border-white/[0.07] bg-zinc-50/70 dark:bg-white/[0.03] p-2.5 text-left hover:border-black/20 dark:hover:border-white/20 transition"
            >
              <div className="flex items-center justify-between">
                <Icon className="h-4 w-4 text-zinc-600 dark:text-zinc-300" />
                {charging && <Zap className="h-3 w-3 text-emerald-500 fill-current" />}
              </div>
              <div className="my-2">
                <div className="font-mono text-base font-bold">{level}%</div>
                <div className="truncate text-[9px] text-zinc-500">{name}</div>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-white/[0.08]">
                <div className={cn("h-full rounded-full transition-all", barColor)} style={{ width: `${level}%` }} />
              </div>
            </button>
          )
        })}
      </div>
    </VelocityWidget>
  )
}
