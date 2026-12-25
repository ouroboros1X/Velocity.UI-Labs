"use client"

import * as React from "react"
import { Zap } from "lucide-react"
import { VelocityWidget, VelocityWidgetBadge, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const HOURS = [
  { hr: "06h", kwh: 0.9, peak: false },
  { hr: "09h", kwh: 1.6, peak: false },
  { hr: "12h", kwh: 1.4, peak: false },
  { hr: "15h", kwh: 2.1, peak: false },
  { hr: "18h", kwh: 3.4, peak: true },
  { hr: "20h", kwh: 3.2, peak: true },
  { hr: "22h", kwh: 2.0, peak: false },
]

export interface EnergyConsumptionCardProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function EnergyConsumptionCard({ surface = "obsidian", className }: EnergyConsumptionCardProps) {
  const [selected, setSelected] = React.useState(4)
  const total = 14.6

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Zap className="h-4 w-4 text-amber-400" />
          <div>
            <div className="font-mono text-sm font-bold">{total} kWh Today</div>
            <div className="text-[10px] text-zinc-500">
              {HOURS[selected].hr}: {HOURS[selected].kwh} kWh {HOURS[selected].peak ? "(Peak Tariff)" : "(Standard)"}
            </div>
          </div>
        </div>
        <VelocityWidgetBadge className="border-emerald-500/30 bg-emerald-500/10 text-emerald-500 font-mono">
          42% Solar Offset
        </VelocityWidgetBadge>
      </div>

      <div className="my-auto grid h-20 grid-cols-7 items-end gap-2 pt-2">
        {HOURS.map((h, idx) => (
          <button
            key={h.hr}
            type="button"
            onClick={() => setSelected(idx)}
            className="flex h-full flex-col items-center justify-end gap-1"
          >
            <div className="flex w-full flex-1 items-end">
              <div
                className={cn(
                  "w-full rounded-t-md transition-all",
                  h.peak ? "bg-amber-400" : "bg-emerald-500/80",
                  selected === idx && "ring-2 ring-white/50",
                )}
                style={{ height: `${Math.round((h.kwh / 3.6) * 100)}%` }}
              />
            </div>
            <span className="font-mono text-[9px] text-zinc-500">{h.hr}</span>
          </button>
        ))}
      </div>
    </VelocityWidget>
  )
}
