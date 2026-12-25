"use client"

import * as React from "react"
import { LifeBuoy, Check } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

interface TicketRow {
  id: string
  subject: string
  priority: "Urgent" | "High" | "Normal"
  sla: string
  assigned: boolean
  resolved: boolean
}

const INITIAL_TICKETS: TicketRow[] = [
  { id: "TK-402", subject: "SSO callback mismatch on custom domain", priority: "Urgent", sla: "14m left", assigned: false, resolved: false },
  { id: "TK-401", subject: "Rate limit burst header configuration", priority: "High", sla: "1h 12m", assigned: true, resolved: false },
  { id: "TK-399", subject: "Invoice VAT ID receipt regeneration", priority: "Normal", sla: "3h 40m", assigned: false, resolved: false },
]

export interface SupportTicketQueueProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function SupportTicketQueue({ surface = "obsidian", className }: SupportTicketQueueProps) {
  const [tickets, setTickets] = React.useState(INITIAL_TICKETS)

  return (
    <VelocityWidget size="lg" surface={surface} className={cn("justify-between gap-3", className)}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <LifeBuoy className="h-4 w-4 text-emerald-500" />
          <div>
            <h3 className="text-sm font-bold">Support Queue</h3>
            <p className="text-[11px] text-zinc-500">
              {tickets.filter((t) => !t.resolved).length} open · SLA target 99%
            </p>
          </div>
        </div>
      </div>

      <div className="flex-1 space-y-2.5 overflow-y-auto">
        {tickets.map((t) => (
          <div
            key={t.id}
            className={cn(
              "space-y-2.5 rounded-2xl border p-3.5 transition",
              t.resolved
                ? "border-emerald-500/30 bg-emerald-500/5 opacity-60"
                : "border-black/[0.06] dark:border-white/[0.07] bg-zinc-50/70 dark:bg-white/[0.03]",
            )}
          >
            <div className="flex items-center justify-between text-[10px]">
              <span className="inline-flex items-center gap-1.5 font-mono font-bold">
                <span
                  className={cn(
                    "h-2 w-2 rounded-full",
                    t.priority === "Urgent" ? "bg-rose-500" : t.priority === "High" ? "bg-amber-400" : "bg-sky-400",
                  )}
                />
                {t.id} · {t.priority}
              </span>
              <span className="font-mono text-zinc-500">{t.resolved ? "Resolved" : t.sla}</span>
            </div>

            <div className="text-xs font-semibold leading-snug">{t.subject}</div>

            <div className="flex items-center gap-2">
              <VelocityWidgetAction
                onClick={() =>
                  setTickets((prev) => prev.map((x) => (x.id === t.id ? { ...x, assigned: !x.assigned } : x)))
                }
                className="h-7 px-3 text-[10px] font-medium"
              >
                {t.assigned ? "Assigned to You" : "Assign"}
              </VelocityWidgetAction>
              <VelocityWidgetAction
                onClick={() =>
                  setTickets((prev) => prev.map((x) => (x.id === t.id ? { ...x, resolved: !x.resolved } : x)))
                }
                className={cn(
                  "h-7 gap-1 px-3 text-[10px] font-semibold",
                  t.resolved && "border-emerald-500/40 bg-emerald-500/15 text-emerald-500",
                )}
              >
                <Check className="h-3 w-3" />
                {t.resolved ? "Reopen" : "Resolve"}
              </VelocityWidgetAction>
            </div>
          </div>
        ))}
      </div>
    </VelocityWidget>
  )
}
