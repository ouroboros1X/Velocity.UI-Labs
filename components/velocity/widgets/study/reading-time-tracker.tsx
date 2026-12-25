"use client"

import * as React from "react"
import { BookOpen, Plus } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, type VelocityWidgetSurface } from "../_core"

export interface ReadingTimeTrackerProps {
  surface?: VelocityWidgetSurface
  title?: string
  totalPages?: number
  className?: string
}

export function ReadingTimeTracker({
  surface = "obsidian",
  title = "Designing Data-Intensive Apps",
  totalPages = 320,
  className,
}: ReadingTimeTrackerProps) {
  const [page, setPage] = React.useState(184)
  const pct = Math.min(100, Math.round((page / totalPages) * 100))

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="my-auto flex items-center gap-4">
        <div className="flex h-24 w-16 shrink-0 flex-col items-center justify-center rounded-xl border border-black/10 dark:border-white/10 bg-gradient-to-br from-amber-500/30 via-orange-500/20 to-rose-500/30 p-2 text-center">
          <BookOpen className="h-6 w-6 text-amber-400" />
          <span className="mt-1 font-mono text-[9px] font-bold">{pct}%</span>
        </div>

        <div className="min-w-0 flex-1 space-y-2.5">
          <div>
            <div className="truncate text-sm font-bold">{title}</div>
            <div className="font-mono text-[10px] text-zinc-500">
              Page {page} of {totalPages} · Est finish Jan 14
            </div>
          </div>

          <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-white/[0.08]">
            <div className="h-full rounded-full bg-amber-400 transition-all duration-300" style={{ width: `${pct}%` }} />
          </div>

          <div className="flex items-center justify-between">
            <span className="text-[10px] text-zinc-500">{totalPages - page} pages left</span>
            <VelocityWidgetAction
              onClick={() => setPage((p) => Math.min(totalPages, p + 10))}
              className="h-7 gap-1 px-2.5 font-mono text-[10px] font-semibold"
            >
              <Plus className="h-3 w-3" /> 10 pages
            </VelocityWidgetAction>
          </div>
        </div>
      </div>
    </VelocityWidget>
  )
}
