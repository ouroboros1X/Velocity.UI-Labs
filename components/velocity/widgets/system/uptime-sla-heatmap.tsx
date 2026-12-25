"use client"

import * as React from "react"
import { VelocityWidget, VelocityWidgetBadge, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const DAYS_30 = Array.from({ length: 30 }, (_, i) => ({
  day: i + 1,
  uptime: i === 11 ? 99.4 : i === 22 ? 99.8 : 100,
}))

export interface UptimeSlaHeatmapProps {
  surface?: VelocityWidgetSurface
  serviceName?: string
  className?: string
}

export function UptimeSlaHeatmap({
  surface = "obsidian",
  serviceName = "Velocity Edge API",
  className,
}: UptimeSlaHeatmapProps) {
  const [hovered, setHovered] = React.useState<number | null>(null)
  const active = hovered !== null ? DAYS_30[hovered] : null

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-bold">{serviceName}</span>
          <div className="text-[10px] text-zinc-500">
            {active ? `Day ${active.day}: ${active.uptime}% uptime` : "30-day rolling availability"}
          </div>
        </div>
        <VelocityWidgetBadge className="border-emerald-500/30 bg-emerald-500/10 text-emerald-500 font-mono">
          99.98% SLA
        </VelocityWidgetBadge>
      </div>

      <div className="my-auto flex h-16 items-end gap-1 pt-2">
        {DAYS_30.map((d, idx) => (
          <button
            key={d.day}
            type="button"
            aria-label={`Day ${d.day} uptime ${d.uptime}%`}
            onMouseEnter={() => setHovered(idx)}
            onMouseLeave={() => setHovered(null)}
            className={cn(
              "h-full flex-1 rounded-sm transition-transform hover:scale-y-110",
              d.uptime === 100
                ? "bg-emerald-500/85 hover:bg-emerald-400"
                : d.uptime >= 99.8
                  ? "bg-amber-400"
                  : "bg-rose-500",
            )}
          />
        ))}
      </div>

      <div className="flex items-center justify-between text-[10px] text-zinc-500">
        <span>30 days ago</span>
        <span className="text-emerald-500 font-medium">All systems operational</span>
        <span>Today</span>
      </div>
    </VelocityWidget>
  )
}
