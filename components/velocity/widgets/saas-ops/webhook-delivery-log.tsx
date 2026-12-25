"use client"

import * as React from "react"
import { RotateCw } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

interface WebhookEvent {
  id: string
  path: string
  code: number
  ms: number
}

const INITIAL_LOGS: WebhookEvent[] = [
  { id: "w1", path: "/hooks/deploy.ready", code: 200, ms: 44 },
  { id: "w2", path: "/hooks/billing.paid", code: 200, ms: 62 },
  { id: "w3", path: "/hooks/sync.catalog", code: 500, ms: 84 },
]

export interface WebhookDeliveryLogProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function WebhookDeliveryLog({ surface = "obsidian", className }: WebhookDeliveryLogProps) {
  const [logs, setLogs] = React.useState(INITIAL_LOGS)

  const retry = (id: string) => {
    setLogs((prev) => prev.map((l) => (l.id === id ? { ...l, code: 200, ms: 39 } : l)))
  }

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold">Webhook Deliveries</span>
        <span className="font-mono text-[10px] text-zinc-500">
          {logs.filter((l) => l.code === 200).length}/3 succeeded
        </span>
      </div>

      <div className="my-auto space-y-1.5 pt-1">
        {logs.map((row) => {
          const ok = row.code === 200
          return (
            <div
              key={row.id}
              className="flex items-center justify-between gap-2 rounded-xl border border-black/[0.06] dark:border-white/[0.07] bg-zinc-50/70 dark:bg-white/[0.03] px-3 py-1.5 text-xs"
            >
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className={cn(
                    "rounded-md px-1.5 py-0.5 font-mono text-[9px] font-bold shrink-0",
                    ok ? "bg-emerald-500/15 text-emerald-500" : "bg-rose-500/15 text-rose-500",
                  )}
                >
                  {ok ? "200 OK" : "500 ERR"}
                </span>
                <span className="truncate font-mono text-[11px]">{row.path}</span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="font-mono text-[10px] text-zinc-500">{row.ms}ms</span>
                {!ok && (
                  <VelocityWidgetAction
                    aria-label={`Retry ${row.path}`}
                    onClick={() => retry(row.id)}
                    className="h-6 gap-1 px-2 text-[9px] font-semibold text-rose-500 border-rose-500/30"
                  >
                    <RotateCw className="h-2.5 w-2.5" /> Retry
                  </VelocityWidgetAction>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </VelocityWidget>
  )
}
