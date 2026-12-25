"use client"

import * as React from "react"
import { Star } from "lucide-react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const STARS = [
  { stars: 5, count: 1092, pct: 85 },
  { stars: 4, count: 138, pct: 11 },
  { stars: 3, count: 34, pct: 3 },
  { stars: 2, count: 12, pct: 1 },
  { stars: 1, count: 8, pct: 0.6 },
]

export interface ProductRatingBreakdownProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ProductRatingBreakdown({ surface = "obsidian", className }: ProductRatingBreakdownProps) {
  const [hovered, setHovered] = React.useState<number | null>(null)
  const active = hovered !== null ? STARS[hovered] : null

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="my-auto grid grid-cols-[120px_1fr] items-center gap-4">
        <div className="text-center border-r border-black/[0.06] dark:border-white/[0.07] pr-3">
          <div className="flex items-center justify-center gap-1 font-mono text-4xl font-bold">
            4.9
            <Star className="h-5 w-5 text-amber-400 fill-current" />
          </div>
          <div className="mt-1 font-mono text-[10px] text-zinc-500">1,284 reviews</div>
          <div className="mt-1 text-[10px] text-emerald-500 font-medium">
            {active ? `${active.stars}★: ${active.count}` : "96% recommend"}
          </div>
        </div>

        <div className="space-y-1.5">
          {STARS.map((row, idx) => (
            <button
              key={row.stars}
              type="button"
              onMouseEnter={() => setHovered(idx)}
              onMouseLeave={() => setHovered(null)}
              className="flex w-full items-center gap-2 text-[10px]"
            >
              <span className="w-4 font-mono text-zinc-500">{row.stars}★</span>
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-zinc-200 dark:bg-white/[0.08]">
                <div
                  className={cn("h-full rounded-full transition-all", hovered === idx ? "bg-amber-300" : "bg-amber-400")}
                  style={{ width: `${row.pct}%` }}
                />
              </div>
              <span className="w-9 text-right font-mono text-zinc-500">{row.count}</span>
            </button>
          ))}
        </div>
      </div>
    </VelocityWidget>
  )
}
