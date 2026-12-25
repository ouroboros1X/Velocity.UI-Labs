"use client"

import * as React from "react"
import { Bell, CheckCheck, X } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, VelocityWidgetBadge, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

interface Notice {
  id: string
  category: "Deploy" | "Mention" | "PR"
  title: string
  time: string
  unread: boolean
}

const INITIAL_NOTICES: Notice[] = [
  { id: "1", category: "Deploy", title: "velocity-ui-labs production build succeeded", time: "4m ago", unread: true },
  { id: "2", category: "PR", title: "Aarav approved #142 Velocity Bento Widgets", time: "18m ago", unread: true },
  { id: "3", category: "Mention", title: "@velocityui mentioned in MCP smoke tests", time: "42m ago", unread: true },
  { id: "4", category: "Deploy", title: "Registry JSON index refreshed (1,656 items)", time: "2h ago", unread: false },
]

export interface NotificationsDigestProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function NotificationsDigest({ surface = "obsidian", className }: NotificationsDigestProps) {
  const [items, setItems] = React.useState<Notice[]>(INITIAL_NOTICES)
  const unreadCount = items.filter((i) => i.unread).length

  return (
    <VelocityWidget size="lg" surface={surface} className={cn("justify-between gap-3", className)}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bell className="h-4 w-4 text-emerald-500" />
          <h3 className="text-sm font-bold">Notifications</h3>
          <VelocityWidgetBadge className="font-mono text-emerald-500">{unreadCount} unread</VelocityWidgetBadge>
        </div>
        <VelocityWidgetAction
          onClick={() => setItems((prev) => prev.map((x) => ({ ...x, unread: false })))}
          className="h-7 gap-1 px-2.5 text-[10px] font-medium"
        >
          <CheckCheck className="h-3.5 w-3.5" />
          Mark all read
        </VelocityWidgetAction>
      </div>

      <div className="flex-1 space-y-2 overflow-y-auto">
        {items.map((n) => (
          <div
            key={n.id}
            className={cn(
              "flex items-start justify-between gap-2 rounded-2xl border p-3 transition",
              n.unread
                ? "border-emerald-500/30 bg-emerald-500/5"
                : "border-black/[0.06] dark:border-white/[0.07] bg-zinc-50/70 dark:bg-white/[0.03] opacity-75",
            )}
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-zinc-900 px-2 py-0.5 text-[9px] font-bold text-white dark:bg-white/10">
                  {n.category}
                </span>
                <span className="font-mono text-[10px] text-zinc-500">{n.time}</span>
              </div>
              <p className="mt-1.5 text-xs font-medium leading-snug">{n.title}</p>
            </div>
            <button
              type="button"
              aria-label="Dismiss notification"
              onClick={() => setItems((prev) => prev.filter((x) => x.id !== n.id))}
              className="rounded-full p-1 text-zinc-400 hover:bg-zinc-200 dark:hover:bg-white/10"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </VelocityWidget>
  )
}
