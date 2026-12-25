"use client"

import * as React from "react"
import { Play, Clock } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, type VelocityWidgetSurface } from "../_core"

const INITIAL_JOBS = [
  { name: "nightly-backup", next: "in 2h 14m" },
  { name: "sync-registry", next: "in 18m" },
  { name: "purge-cache", next: "in 45m" },
]

export interface CronJobSchedulerProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function CronJobScheduler({ surface = "obsidian", className }: CronJobSchedulerProps) {
  const [jobs, setJobs] = React.useState(INITIAL_JOBS)

  const trigger = (name: string) => {
    setJobs((prev) => prev.map((j) => (j.name === name ? { ...j, next: "Ran just now ✓" } : j)))
  }

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold">
          <Clock className="h-3.5 w-3.5 text-sky-400" />
          Cron Jobs
        </span>
        <span className="font-mono text-[10px] text-zinc-500">UTC Schedule</span>
      </div>

      <div className="my-auto space-y-1.5 pt-1">
        {jobs.map((j) => (
          <div
            key={j.name}
            className="flex items-center justify-between rounded-xl border border-black/[0.06] dark:border-white/[0.07] bg-zinc-50/70 dark:bg-white/[0.03] px-3 py-1.5 text-xs"
          >
            <span className="font-mono font-semibold">{j.name}</span>
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-[10px] text-zinc-500">{j.next}</span>
              <VelocityWidgetAction
                aria-label={`Run ${j.name} now`}
                onClick={() => trigger(j.name)}
                className="h-6 gap-1 px-2 text-[9px] font-semibold"
              >
                <Play className="h-2.5 w-2.5 fill-current text-emerald-500" /> Run Now
              </VelocityWidgetAction>
            </div>
          </div>
        ))}
      </div>
    </VelocityWidget>
  )
}
