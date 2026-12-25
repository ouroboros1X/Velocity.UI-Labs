"use client"

import * as React from "react"
import { HardDrive } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const BUCKETS = [
  { label: "Components", gb: 18.4, color: "bg-emerald-500" },
  { label: "Assets", gb: 14.2, color: "bg-sky-500" },
  { label: "Builds", gb: 9.6, color: "bg-violet-500" },
  { label: "Free", gb: 57.8, color: "bg-zinc-300 dark:bg-white/15" },
]

export interface StorageQuotaBarProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function StorageQuotaBar({ surface = "obsidian", className }: StorageQuotaBarProps) {
  const [managing, setManaging] = React.useState(false)
  const used = 42.2

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <HardDrive className="h-4 w-4 text-sky-500" />
          <span className="text-xs font-bold">Workspace Storage</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] text-zinc-500">{used} / 100 GB</span>
          <VelocityWidgetAction onClick={() => setManaging((m) => !m)} className="h-6 px-2.5 text-[10px] font-medium">
            {managing ? "Done" : "Manage"}
          </VelocityWidgetAction>
        </div>
      </div>

      <div className="my-auto space-y-3">
        <div className="flex h-3.5 w-full overflow-hidden rounded-full">
          {BUCKETS.map((b) => (
            <div key={b.label} className={b.color} style={{ width: `${b.gb}%` }} />
          ))}
        </div>

        <div className="grid grid-cols-4 gap-2">
          {BUCKETS.map((b) => (
            <div key={b.label} className="text-left">
              <div className="flex items-center gap-1.5 text-[10px] text-zinc-500">
                <span className={cn("h-2 w-2 rounded-full", b.color)} />
                {b.label}
              </div>
              <div className="mt-0.5 font-mono text-xs font-bold">{b.gb} GB</div>
            </div>
          ))}
        </div>
      </div>

      {managing && (
        <div className="text-[10px] font-medium text-emerald-500">
          Auto-pruning build artifacts older than 14 days enabled.
        </div>
      )}
    </VelocityWidget>
  )
}
