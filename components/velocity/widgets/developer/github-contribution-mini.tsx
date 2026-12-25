"use client"

import * as React from "react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const CELLS = Array.from({ length: 16 * 5 }, (_, i) => ({
  id: i,
  commits: (i * 7 + (i % 5) * 3) % 9,
  week: Math.floor(i / 5) + 1,
}))

export interface GithubContributionMiniProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function GithubContributionMini({ surface = "obsidian", className }: GithubContributionMiniProps) {
  const [hovered, setHovered] = React.useState<number | null>(null)
  const total = CELLS.reduce((s, c) => s + c.commits, 0)
  const active = hovered !== null ? CELLS[hovered] : null

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-bold">Contribution Graph</span>
          <div className="text-[10px] text-zinc-500">
            {active ? `Week ${active.week}: ${active.commits} commits` : `${total} commits in last 16 weeks`}
          </div>
        </div>
        <div className="flex items-center gap-1 text-[9px] text-zinc-500">
          <span>Less</span>
          <span className="h-2 w-2 rounded-[2px] bg-zinc-200 dark:bg-white/[0.06]" />
          <span className="h-2 w-2 rounded-[2px] bg-emerald-500/40" />
          <span className="h-2 w-2 rounded-[2px] bg-emerald-500" />
          <span>More</span>
        </div>
      </div>

      <div className="my-auto grid grid-cols-16 gap-1 pt-1">
        {CELLS.map((cell, idx) => (
          <button
            key={cell.id}
            type="button"
            aria-label={`Week ${cell.week}, ${cell.commits} commits`}
            onMouseEnter={() => setHovered(idx)}
            onMouseLeave={() => setHovered(null)}
            className={cn(
              "aspect-square rounded-[3px] transition",
              cell.commits === 0 && "bg-zinc-200/70 dark:bg-white/[0.05]",
              cell.commits > 0 && cell.commits <= 3 && "bg-emerald-500/35",
              cell.commits >= 4 && cell.commits <= 6 && "bg-emerald-500/65",
              cell.commits >= 7 && "bg-emerald-500",
            )}
          />
        ))}
      </div>
    </VelocityWidget>
  )
}
