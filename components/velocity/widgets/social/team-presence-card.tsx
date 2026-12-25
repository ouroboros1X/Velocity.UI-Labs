"use client"

import * as React from "react"
import { Send, Check } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const TEAM = [
  { id: "vd", name: "Vinayak D.", role: "Design Systems", status: "Online", dot: "bg-emerald-500" },
  { id: "ak", name: "Aarav K.", role: "Core UI", status: "Focus", dot: "bg-violet-500" },
  { id: "sr", name: "Sana R.", role: "MCP Infra", status: "In Meeting", dot: "bg-amber-500" },
]

export interface TeamPresenceCardProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function TeamPresenceCard({ surface = "obsidian", className }: TeamPresenceCardProps) {
  const [pinged, setPinged] = React.useState<string | null>(null)

  const ping = (id: string) => {
    setPinged(id)
    window.setTimeout(() => setPinged(null), 1200)
  }

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold">Team Presence</span>
        <span className="font-mono text-[10px] text-emerald-500">3 active now</span>
      </div>

      <div className="my-auto space-y-1.5 pt-1">
        {TEAM.map((m) => (
          <div
            key={m.id}
            className="flex items-center justify-between rounded-xl border border-black/[0.06] dark:border-white/[0.07] bg-zinc-50/70 dark:bg-white/[0.03] px-3 py-1.5 text-xs"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-[10px] font-bold text-white dark:bg-white/15">
                {m.name.slice(0, 2).toUpperCase()}
                <span className={cn("absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white dark:border-[#0B0B0D]", m.dot)} />
              </div>
              <div className="min-w-0">
                <div className="truncate font-semibold">{m.name}</div>
                <div className="text-[10px] text-zinc-500">{m.role} · {m.status}</div>
              </div>
            </div>
            <VelocityWidgetAction
              aria-label={`Ping ${m.name}`}
              onClick={() => ping(m.id)}
              className="h-6 px-2.5 gap-1 text-[10px] font-medium"
            >
              {pinged === m.id ? <Check className="h-3 w-3 text-emerald-500" /> : <Send className="h-3 w-3" />}
              {pinged === m.id ? "Sent" : "Ping"}
            </VelocityWidgetAction>
          </div>
        ))}
      </div>
    </VelocityWidget>
  )
}
