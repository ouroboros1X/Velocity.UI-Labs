"use client"

import * as React from "react"
import { Laptop, Smartphone, ShieldAlert } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

interface SessionItem {
  id: string
  device: string
  city: string
  ip: string
  current?: boolean
  kind: "desktop" | "mobile"
}

const INITIAL_SESSIONS: SessionItem[] = [
  { id: "s1", device: "MacBook Pro", city: "Nagpur", ip: "103.21.14.8", current: true, kind: "desktop" },
  { id: "s2", device: "iPhone 16 Pro", city: "Mumbai", ip: "49.36.92.14", kind: "mobile" },
  { id: "s3", device: "Linux Build Box", city: "Bengaluru", ip: "172.16.8.42", kind: "desktop" },
  { id: "s4", device: "iPad Air", city: "Nagpur", ip: "103.21.14.9", kind: "mobile" },
]

export interface SessionAuditLogProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function SessionAuditLog({ surface = "obsidian", className }: SessionAuditLogProps) {
  const [sessions, setSessions] = React.useState(INITIAL_SESSIONS)

  return (
    <VelocityWidget size="lg" surface={surface} className={cn("justify-between gap-3", className)}>
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold">Active Sessions</h3>
          <p className="text-[11px] text-zinc-500">{sessions.length} authenticated devices</p>
        </div>
        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-500">
          <ShieldAlert className="h-3.5 w-3.5" /> Zero anomalies
        </span>
      </div>

      <div className="flex-1 space-y-2 overflow-y-auto">
        {sessions.map((s) => (
          <div
            key={s.id}
            className="flex items-center justify-between gap-3 rounded-2xl border border-black/[0.06] dark:border-white/[0.07] bg-zinc-50/70 dark:bg-white/[0.03] px-3.5 py-3"
          >
            <div className="flex items-center gap-3 min-w-0">
              {s.kind === "desktop" ? (
                <Laptop className="h-4 w-4 text-zinc-500 shrink-0" />
              ) : (
                <Smartphone className="h-4 w-4 text-zinc-500 shrink-0" />
              )}
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  <span className="truncate text-xs font-bold">{s.device} · {s.city}</span>
                </div>
                <div className="font-mono text-[10px] text-zinc-500">{s.ip}</div>
              </div>
            </div>

            {s.current ? (
              <span className="rounded-full bg-emerald-500/15 px-2.5 py-1 text-[10px] font-semibold text-emerald-500">
                Current
              </span>
            ) : (
              <VelocityWidgetAction
                onClick={() => setSessions((prev) => prev.filter((x) => x.id !== s.id))}
                className="h-7 px-3 text-[10px] font-semibold text-rose-500 border-rose-500/30 hover:bg-rose-500/15"
              >
                Revoke
              </VelocityWidgetAction>
            )}
          </div>
        ))}
      </div>
    </VelocityWidget>
  )
}
