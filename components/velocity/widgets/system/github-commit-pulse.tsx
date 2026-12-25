"use client"

import * as React from "react"
import { Download, GitCommit } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, useExportData, type VelocityWidgetSurface } from "../_core"

const COMMIT_DAYS = [
  { day: "Mon", commits: 14 },
  { day: "Tue", commits: 22 },
  { day: "Wed", commits: 18 },
  { day: "Thu", commits: 31 },
  { day: "Fri", commits: 27 },
  { day: "Sat", commits: 11 },
  { day: "Sun", commits: 19 },
]

export interface GithubCommitPulseProps {
  surface?: VelocityWidgetSurface
  repo?: string
  className?: string
}

export function GithubCommitPulse({
  surface = "obsidian",
  repo = "velocity-ui-labs",
  className,
}: GithubCommitPulseProps) {
  const [selected, setSelected] = React.useState(3)
  const { exportJson, lastExported } = useExportData()
  const total = COMMIT_DAYS.reduce((s, d) => s + d.commits, 0)
  const max = Math.max(...COMMIT_DAYS.map((d) => d.commits))

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold">
            <GitCommit className="h-3.5 w-3.5 text-emerald-500" />
            {repo}
          </span>
          <div className="text-[10px] text-zinc-500">
            {lastExported
              ? `Downloaded ${lastExported}`
              : `${total} commits this week · ${COMMIT_DAYS[selected].day}: ${COMMIT_DAYS[selected].commits}`}
          </div>
        </div>
        <VelocityWidgetAction
          aria-label="Export commit pulse JSON"
          onClick={() => exportJson("velocity-commits", COMMIT_DAYS)}
          className="h-7 gap-1 px-2.5 text-[10px] font-medium"
        >
          <Download className="h-3 w-3" />
          JSON
        </VelocityWidgetAction>
      </div>

      <div className="my-auto grid h-24 grid-cols-7 items-end gap-2 pt-2">
        {COMMIT_DAYS.map((d, idx) => (
          <button
            key={d.day}
            type="button"
            onClick={() => setSelected(idx)}
            className="flex h-full flex-col items-center justify-end gap-1"
          >
            <div className="flex w-full flex-1 items-end justify-center">
              <div
                className={`w-full max-w-[24px] rounded-t-lg transition-all ${
                  selected === idx ? "bg-emerald-500" : "bg-emerald-500/35 hover:bg-emerald-500/60"
                }`}
                style={{ height: `${Math.round((d.commits / max) * 100)}%` }}
              />
            </div>
            <span className="font-mono text-[9px] text-zinc-500">{d.day}</span>
          </button>
        ))}
      </div>
    </VelocityWidget>
  )
}
