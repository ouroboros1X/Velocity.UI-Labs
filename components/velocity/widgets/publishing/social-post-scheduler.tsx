"use client"

import * as React from "react"
import { CalendarClock, Send, CheckCircle2 } from "lucide-react"
import {
  VelocityWidget,
  VelocityWidgetBadge,
  type VelocityWidgetSurface,
} from "../_core"
import { cn } from "@/lib/utils"

interface ScheduledPost {
  id: string
  platform: "X / Social" | "Newsletter" | "LinkedIn" | "Changelog"
  title: string
  schedule: string
  status: "Scheduled" | "Draft" | "Published"
}

const INITIAL_POSTS: ScheduledPost[] = [
  {
    id: "p1",
    platform: "X / Social",
    title: "Launching 150 Clean-Room Bento Widgets",
    schedule: "Today · 16:00",
    status: "Scheduled",
  },
  {
    id: "p2",
    platform: "Changelog",
    title: "Velocity v2.6 Registry & MCP Updates",
    schedule: "Tomorrow · 09:30",
    status: "Scheduled",
  },
  {
    id: "p3",
    platform: "Newsletter",
    title: "Designing Tabular Interfaces That Never Jitter",
    schedule: "Fri · 11:00",
    status: "Draft",
  },
  {
    id: "p4",
    platform: "LinkedIn",
    title: "Zero-Runtime Bloat Component Architecture",
    schedule: "Mon · 14:00",
    status: "Scheduled",
  },
]

export interface SocialPostSchedulerProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function SocialPostScheduler({
  surface = "obsidian",
  className,
}: SocialPostSchedulerProps) {
  const [posts, setPosts] = React.useState(INITIAL_POSTS)
  const [filter, setFilter] = React.useState<"All" | "Scheduled" | "Draft">("All")

  const togglePublish = (id: string) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id
          ? {
              ...post,
              status: post.status === "Published" ? "Scheduled" : "Published",
            }
          : post
      )
    )
  }

  const visible = posts.filter((p) =>
    filter === "All" ? true : p.status === filter
  )

  return (
    <VelocityWidget
      size="lg"
      surface={surface}
      className={cn("p-4 justify-between", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <CalendarClock className="size-4 text-violet-400" />
          <span className="text-sm font-semibold text-neutral-900 dark:text-white">
            Publishing Queue
          </span>
        </div>
        <div className="flex items-center gap-1 rounded-full bg-black/[0.05] dark:bg-white/[0.06] p-0.5 text-[11px]">
          {(["All", "Scheduled", "Draft"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={cn(
                "px-2.5 py-0.5 rounded-full font-medium transition-colors",
                filter === tab
                  ? "bg-white text-neutral-900 shadow-xs dark:bg-white/15 dark:text-white"
                  : "text-neutral-500 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-white"
              )}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 my-3 flex flex-col gap-2 overflow-y-auto pr-0.5">
        {visible.map((post) => (
          <div
            key={post.id}
            className="flex items-center justify-between gap-3 rounded-xl border border-black/[0.06] dark:border-white/[0.07] bg-black/[0.02] dark:bg-white/[0.03] px-3 py-2.5"
          >
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-violet-400">
                  {post.platform}
                </span>
                <span className="text-[10px] tabular-nums text-neutral-400">
                  {post.schedule}
                </span>
              </div>
              <p className="mt-0.5 text-xs font-medium text-neutral-900 dark:text-white truncate">
                {post.title}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <VelocityWidgetBadge
                className={
                  post.status === "Published"
                    ? "text-emerald-400 border-emerald-500/25 bg-emerald-500/10"
                    : post.status === "Scheduled"
                      ? "text-sky-400 border-sky-500/25 bg-sky-500/10"
                      : "text-amber-400 border-amber-500/25 bg-amber-500/10"
                }
              >
                {post.status}
              </VelocityWidgetBadge>
              <button
                type="button"
                onClick={() => togglePublish(post.id)}
                className="inline-flex items-center gap-1 rounded-lg border border-black/[0.08] dark:border-white/10 px-2 py-1 text-[10px] font-medium text-neutral-700 dark:text-neutral-200 hover:bg-black/[0.05] dark:hover:bg-white/10 transition-colors"
              >
                {post.status === "Published" ? (
                  <>
                    <CheckCircle2 className="size-3 text-emerald-400" />
                    Live
                  </>
                ) : (
                  <>
                    <Send className="size-3" />
                    Publish Now
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between text-[11px] text-neutral-400 tabular-nums">
        <span>
          {posts.filter((p) => p.status === "Published").length} published ·{" "}
          {posts.filter((p) => p.status === "Scheduled").length} queued
        </span>
        <span>@velocityui</span>
      </div>
    </VelocityWidget>
  )
}
