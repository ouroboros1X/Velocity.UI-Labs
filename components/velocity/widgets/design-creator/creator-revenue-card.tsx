"use client"

import * as React from "react"
import { TrendingUp } from "lucide-react"
import { VelocityWidget, VelocityWidgetBadge, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const DAYS = [
  { day: "M", sales: 18 },
  { day: "T", sales: 24 },
  { day: "W", sales: 21 },
  { day: "T", sales: 32 },
  { day: "F", sales: 29 },
  { day: "S", sales: 38 },
  { day: "S", sales: 35 },
]

export interface CreatorRevenueCardProps {
  surface?: VelocityWidgetSurface
  product?: string
  className?: string
}

export function CreatorRevenueCard({
  surface = "obsidian",
  product = "Velocity Pro Kit",
  className,
}: CreatorRevenueCardProps) {
  const [selected, setSelected] = React.useState(5)
  const todayOrders = DAYS[selected].sales

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-start justify-between">
        <div>
          <span className="text-xs font-bold">{product}</span>
          <div className="mt-0.5 flex items-baseline gap-2">
            <span className="font-mono text-2xl font-bold">${(todayOrders * 49).toLocaleString()}</span>
            <span className="font-mono text-[10px] text-zinc-500">{todayOrders} orders · 4.8% CVR</span>
          </div>
        </div>
        <VelocityWidgetBadge className="border-emerald-500/30 bg-emerald-500/10 text-emerald-500 font-mono">
          <TrendingUp className="h-3 w-3" />
          +22%
        </VelocityWidgetBadge>
      </div>

      <div className="my-auto grid h-20 grid-cols-7 items-end gap-2 pt-2">
        {DAYS.map((d, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setSelected(idx)}
            className="flex h-full flex-col items-center justify-end gap-1"
          >
            <div className="flex w-full flex-1 items-end">
              <div
                className={cn(
                  "w-full rounded-t-lg transition-all",
                  selected === idx ? "bg-emerald-500" : "bg-emerald-500/35 hover:bg-emerald-500/60",
                )}
                style={{ height: `${Math.round((d.sales / 40) * 100)}%` }}
              />
            </div>
            <span className="font-mono text-[9px] text-zinc-500">{d.day}</span>
          </button>
        ))}
      </div>
    </VelocityWidget>
  )
}
