"use client"

import * as React from "react"
import { Box, RotateCw } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

interface ContainerRow {
  id: string
  name: string
  image: string
  cpu: string
  mem: string
  status: "running" | "restarting"
}

const INITIAL_CONTAINERS: ContainerRow[] = [
  { id: "c1", name: "velocity-web", image: "next:16.2", cpu: "14%", mem: "312 MB", status: "running" },
  { id: "c2", name: "edge-router", image: "worker:4.1", cpu: "9%", mem: "128 MB", status: "running" },
  { id: "c3", name: "velocity-mcp", image: "node:24-alpine", cpu: "4%", mem: "96 MB", status: "running" },
  { id: "c4", name: "registry-cdn", image: "caddy:2.9", cpu: "2%", mem: "64 MB", status: "running" },
]

export interface DockerContainerStatsProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function DockerContainerStats({ surface = "obsidian", className }: DockerContainerStatsProps) {
  const [rows, setRows] = React.useState<ContainerRow[]>(INITIAL_CONTAINERS)

  const restart = (id: string) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, status: "restarting" } : r)))
    window.setTimeout(() => {
      setRows((prev) => prev.map((r) => (r.id === id ? { ...r, status: "running" } : r)))
    }, 900)
  }

  return (
    <VelocityWidget size="lg" surface={surface} className={cn("justify-between gap-3", className)}>
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold">Container Runtime</h3>
          <p className="text-[11px] text-zinc-500">{rows.length} services · Bridge network healthy</p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-1 text-[10px] font-semibold text-emerald-500">
          All Up
        </span>
      </div>

      <div className="flex-1 space-y-2">
        {rows.map((row) => (
          <div
            key={row.id}
            className="flex items-center justify-between gap-3 rounded-2xl border border-black/[0.06] dark:border-white/[0.07] bg-zinc-50/70 dark:bg-white/[0.03] px-3.5 py-3"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 text-sky-500">
                <Box className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <div className="truncate font-mono text-xs font-bold">{row.name}</div>
                <div className="truncate font-mono text-[10px] text-zinc-500">{row.image}</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-right font-mono text-[10px]">
                <div className="font-semibold">{row.cpu} CPU</div>
                <div className="text-zinc-500">{row.mem}</div>
              </div>
              <VelocityWidgetAction
                aria-label={`Restart ${row.name}`}
                onClick={() => restart(row.id)}
                className="h-7 w-7"
              >
                <RotateCw className={cn("h-3.5 w-3.5", row.status === "restarting" && "animate-spin text-amber-500")} />
              </VelocityWidgetAction>
            </div>
          </div>
        ))}
      </div>
    </VelocityWidget>
  )
}
