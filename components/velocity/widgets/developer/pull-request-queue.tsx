"use client"

import * as React from "react"
import { GitPullRequest } from "lucide-react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

interface PrItem {
  id: number
  title: string
  status: "Approved" | "Review" | "Draft"
  add: number
  del: number
  author: string
}

const PRS: PrItem[] = [
  { id: 142, title: "feat(widgets): 70-widget bento shell & core hooks", status: "Approved", add: 240, del: 18, author: "VD" },
  { id: 141, title: "perf(registry): prewarm metadata lookups", status: "Review", add: 88, del: 24, author: "AK" },
  { id: 140, title: "fix(mcp): normalize category filters", status: "Approved", add: 42, del: 11, author: "SR" },
  { id: 139, title: "docs(widgets): interactive installation tabs", status: "Draft", add: 156, del: 32, author: "ML" },
]

export interface PullRequestQueueProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function PullRequestQueue({ surface = "obsidian", className }: PullRequestQueueProps) {
  const [filter, setFilter] = React.useState<"All" | PrItem["status"]>("All")
  const visible = filter === "All" ? PRS : PRS.filter((p) => p.status === filter)

  return (
    <VelocityWidget size="lg" surface={surface} className={cn("justify-between gap-3", className)}>
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold">Pull Requests</h3>
          <p className="text-[11px] text-zinc-500">{PRS.length} open in velocity-ui/ui</p>
        </div>
        <div className="flex gap-1">
          {(["All", "Approved", "Review", "Draft"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={cn(
                "rounded-full border px-2 py-0.5 text-[10px] font-medium transition",
                filter === tab
                  ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-500"
                  : "border-black/[0.08] dark:border-white/[0.08] text-zinc-500",
              )}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 space-y-2 overflow-y-auto">
        {visible.map((pr) => (
          <div
            key={pr.id}
            className="flex flex-col gap-2 rounded-2xl border border-black/[0.06] dark:border-white/[0.07] bg-zinc-50/70 dark:bg-white/[0.03] p-3"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <GitPullRequest className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                <span className="truncate text-xs font-semibold">{pr.title}</span>
              </div>
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-[9px] font-bold shrink-0",
                  pr.status === "Approved" && "bg-emerald-500/15 text-emerald-500",
                  pr.status === "Review" && "bg-amber-500/15 text-amber-500",
                  pr.status === "Draft" && "bg-zinc-500/15 text-zinc-400",
                )}
              >
                {pr.status}
              </span>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono">
              <span className="text-zinc-500">
                #{pr.id} · Reviewer <strong className="text-zinc-800 dark:text-zinc-200">{pr.author}</strong>
              </span>
              <span>
                <span className="text-emerald-500">+{pr.add}</span>{" "}
                <span className="text-rose-500">-{pr.del}</span>
              </span>
            </div>
          </div>
        ))}
      </div>
    </VelocityWidget>
  )
}
