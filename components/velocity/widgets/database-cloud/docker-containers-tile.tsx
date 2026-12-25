"use client"

import * as React from "react"
import { Box, Play, RotateCw } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const INITIAL = [
  { name: "velocity-api", running: true, cpu: 22, mem: 41 },
  { name: "postgres-16", running: true, cpu: 18, mem: 64 },
  { name: "redis-cache", running: true, cpu: 7, mem: 28 },
  { name: "worker-01", running: false, cpu: 0, mem: 12 },
]

export interface DockerContainersTileProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function DockerContainersTile({ surface = "obsidian", className }: DockerContainersTileProps) {
  const [rows, setRows] = React.useState(INITIAL)

  const toggle = (name: string) => {
    setRows((prev) =>
      prev.map((r) => (r.name === name ? { ...r, running: !r.running, cpu: !r.running ? 14 : 0 } : r)),
    )
  }

  return (
    <VelocityWidget size="lg" surface={surface} className={cn("justify-between gap-3", className)}>
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold">Docker Containers</h3>
          <p className="text-[11px] text-zinc-500">
            {rows.filter((r) => r.running).length} / {rows.length} running
          </p>
        </div>
        <span className="font-mono text-[10px] text-emerald-500">Engine v27</span>
      </div>

      <div className="flex-1 space-y-2.5">
        {rows.map((r) => (
          <div
            key={r.name}
            className="flex items-center justify-between gap-3 rounded-2xl border border-black/[0.06] dark:border-white/[0.07] bg-zinc-50/70 dark:bg-white/[0.03] px-3.5 py-3"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <Box className="h-4 w-4 text-sky-400 shrink-0" />
              <div className="min-w-0">
                <div className="truncate font-mono text-xs font-bold">{r.name}</div>
                <span
                  className={cn(
                    "inline-block rounded-full px-1.5 py-0.5 font-mono text-[9px] font-bold",
                    r.running ? "bg-emerald-500/15 text-emerald-500" : "bg-zinc-500/15 text-zinc-400",
                  )}
                >
                  {r.running ? "Running" : "Stopped"}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-20 space-y-1 font-mono text-[9px] text-zinc-500">
                <div className="flex justify-between"><span>CPU</span><span>{r.cpu}%</span></div>
                <div className="h-1 w-full rounded-full bg-zinc-200 dark:bg-white/10">
                  <div className="h-full rounded-full bg-emerald-500" style={{ width: `${r.cpu}%` }} />
                </div>
              </div>
              <VelocityWidgetAction aria-label={`${r.running ? "Restart" : "Start"} ${r.name}`} onClick={() => toggle(r.name)} className="h-7 w-7">
                {r.running ? <RotateCw className="h-3 w-3" /> : <Play className="h-3 w-3 fill-current text-emerald-500" />}
              </VelocityWidgetAction>
            </div>
          </div>
        ))}
      </div>
    </VelocityWidget>
  )
}
