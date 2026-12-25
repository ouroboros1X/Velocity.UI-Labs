"use client"

import * as React from "react"
import { Pause, Play, Trash2 } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

interface LogEntry {
  id: number
  level: "INFO" | "WARN" | "ERR"
  msg: string
  time: string
}

const SEED_LOGS: LogEntry[] = [
  { id: 1, level: "INFO", msg: "edge-router hydrated 150 widgets in 12ms", time: "22:50:11" },
  { id: 2, level: "INFO", msg: "registry cache warmed (public/r/*.json)", time: "22:50:14" },
  { id: 3, level: "WARN", msg: "worker-02 memory at 74% threshold", time: "22:50:19" },
  { id: 4, level: "ERR", msg: "POST /hooks/sync timeout retry #1", time: "22:50:22" },
  { id: 5, level: "INFO", msg: "mcp stdio transport heartbeat ok", time: "22:50:25" },
]

export interface LogStreamMiniProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function LogStreamMini({ surface = "obsidian", className }: LogStreamMiniProps) {
  const [logs, setLogs] = React.useState<LogEntry[]>(SEED_LOGS)
  const [filter, setFilter] = React.useState<"ALL" | "INFO" | "WARN" | "ERR">("ALL")
  const [paused, setPaused] = React.useState(false)

  React.useEffect(() => {
    if (paused) return
    const id = window.setInterval(() => {
      setLogs((prev) => {
        const nextId = (prev[prev.length - 1]?.id ?? 0) + 1
        const level: LogEntry["level"] = nextId % 5 === 0 ? "WARN" : "INFO"
        return [...prev.slice(-14), { id: nextId, level, msg: `req#${1000 + nextId} 200 OK · 14ms`, time: "22:50:" + String(nextId % 60).padStart(2, "0") }]
      })
    }, 2400)
    return () => window.clearInterval(id)
  }, [paused])

  const visible = filter === "ALL" ? logs : logs.filter((l) => l.level === filter)

  return (
    <VelocityWidget size="lg" surface={surface} className={cn("justify-between gap-3", className)}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex gap-1 text-[10px]">
          {(["ALL", "INFO", "WARN", "ERR"] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setFilter(lvl)}
              className={cn(
                "rounded-full px-2.5 py-0.5 font-mono font-bold transition",
                filter === lvl ? "bg-emerald-500 text-zinc-950" : "border border-black/10 dark:border-white/10 text-zinc-500",
              )}
            >
              {lvl}
            </button>
          ))}
        </div>
        <div className="flex gap-1">
          <VelocityWidgetAction aria-label={paused ? "Resume stream" : "Pause stream"} onClick={() => setPaused((p) => !p)} className="h-7 w-7">
            {paused ? <Play className="h-3 w-3 fill-current" /> : <Pause className="h-3 w-3" />}
          </VelocityWidgetAction>
          <VelocityWidgetAction aria-label="Clear logs" onClick={() => setLogs([])} className="h-7 w-7">
            <Trash2 className="h-3 w-3" />
          </VelocityWidgetAction>
        </div>
      </div>

      <div className="flex-1 space-y-1.5 overflow-y-auto rounded-2xl border border-black/[0.06] dark:border-white/[0.08] bg-zinc-950 p-3 font-mono text-[10px] text-zinc-200">
        {visible.length === 0 && <div className="text-zinc-500">Log buffer cleared.</div>}
        {visible.map((row) => (
          <div key={row.id} className="flex gap-2 leading-relaxed">
            <span className="text-zinc-500 shrink-0">{row.time}</span>
            <span
              className={cn(
                "font-bold shrink-0",
                row.level === "ERR" ? "text-rose-400" : row.level === "WARN" ? "text-amber-400" : "text-emerald-400",
              )}
            >
              [{row.level}]
            </span>
            <span className="truncate">{row.msg}</span>
          </div>
        ))}
      </div>
    </VelocityWidget>
  )
}
