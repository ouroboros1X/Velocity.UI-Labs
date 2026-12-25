"use client"

import * as React from "react"
import { VelocityWidget, VelocityWidgetBadge, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const DAYS = Array.from({ length: 30 }, (_, i) => ({
  date: `Dec ${i + 1}`,
  uptime: i === 12 ? 99.62 : i === 21 ? 99.85 : 100,
}))

export interface ServerUptimeBarsProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ServerUptimeBars({ surface = "obsidian", className }: ServerUptimeBarsProps) {
  const [hovered, setHovered] = React.useState<number | null>(null)
  const item = hovered !== null ? DAYS[hovered] : null

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-bold">Core Gateway Uptime</span>
          <div className="text-[10px] text-zinc-500">
            {item ? `${item.date} · ${item.uptime}% operational` : "30-day rolling availability"}
          </div>
        </div>
        <VelocityWidgetBadge className="border-emerald-500/30 bg-emerald-500/10 text-emerald-500 font-mono">
          99.98%
        </VelocityWidgetBadge>
      </div>

      <div className="my-auto flex h-16 items-end gap-1 pt-2">
        {DAYS.map((d, idx) => (
          <button
            key={d.date}
            type="button"
            aria-label={`${d.date} ${d.uptime}%`}
            onMouseEnter={() => setHovered(idx)}
            onMouseLeave={() => setHovered(null)}
            className={cn(
              "h-full flex-1 rounded-sm transition-transform hover:scale-y-110",
              d.uptime === 100 ? "bg-emerald-500" : "bg-amber-400",
            )}
          />
        ))}
      </div>

      <div className="flex items-center justify-between text-[10px] text-zinc-500">
        <span>30d ago</span>
        <span className="text-emerald-500 font-medium">Operational</span>
        <span>Today</span>
      </div>
    </VelocityWidget>
  )
}
