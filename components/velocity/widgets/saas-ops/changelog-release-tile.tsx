"use client"

import * as React from "react"
import { ArrowUpRight } from "lucide-react"
import { VelocityWidget, VelocityWidgetBadge, type VelocityWidgetSurface } from "../_core"

const NOTES = [
  "Added 100 clean-room Bento widgets across 16 categories",
  "Tabular numerals enforced across all live clocks & counters",
  "Full npm subpath exports with tree-shaking sideEffects",
]

export interface ChangelogReleaseTileProps {
  surface?: VelocityWidgetSurface
  version?: string
  dateLabel?: string
  className?: string
}

export function ChangelogReleaseTile({
  surface = "obsidian",
  version = "v2.5.0",
  dateLabel = "Dec 25, 2026",
  className,
}: ChangelogReleaseTileProps) {
  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <VelocityWidgetBadge className="border-emerald-500/40 bg-emerald-500/15 text-emerald-500 font-mono font-bold">
            {version}
          </VelocityWidgetBadge>
          <span className="text-xs font-bold">Velocity Release</span>
        </div>
        <span className="font-mono text-[10px] text-zinc-500">{dateLabel}</span>
      </div>

      <ul className="my-auto space-y-1 text-[11px] text-zinc-600 dark:text-zinc-300">
        {NOTES.map((line) => (
          <li key={line} className="flex items-center gap-2 truncate">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />
            <span className="truncate">{line}</span>
          </li>
        ))}
      </ul>

      <div className="flex justify-end">
        <a
          href="/docs/guide/introduction"
          className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-500 hover:underline"
        >
          View Notes <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </VelocityWidget>
  )
}
