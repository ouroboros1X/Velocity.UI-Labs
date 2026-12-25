"use client"

import * as React from "react"
import { Bookmark, ExternalLink, Archive } from "lucide-react"
import {
  VelocityWidget,
  VelocityWidgetBadge,
  type VelocityWidgetSurface,
} from "../_core"
import { cn } from "@/lib/utils"

interface VaultItem {
  id: string
  title: string
  tag: "Design" | "React" | "Perf"
  url: string
  unread: boolean
  archived: boolean
}

const INITIAL_LINKS: VaultItem[] = [
  {
    id: "b1",
    title: "CSS Container Query Grid Architecture",
    tag: "Design",
    url: "/docs",
    unread: true,
    archived: false,
  },
  {
    id: "b2",
    title: "React 19 Concurrent Transitions Guide",
    tag: "React",
    url: "/docs",
    unread: true,
    archived: false,
  },
  {
    id: "b3",
    title: "Zero-Allocation SVG Sparkline Patterns",
    tag: "Perf",
    url: "/docs",
    unread: false,
    archived: false,
  },
]

export interface BookmarkVaultTileProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function BookmarkVaultTile({
  surface = "obsidian",
  className,
}: BookmarkVaultTileProps) {
  const [items, setItems] = React.useState(INITIAL_LINKS)

  const activeItems = items.filter((i) => !i.archived)

  const toggleArchive = (id: string) => {
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, archived: true } : i))
    )
  }

  const restoreAll = () => {
    setItems(INITIAL_LINKS)
  }

  return (
    <VelocityWidget
      size="md"
      surface={surface}
      className={cn("p-4 justify-between", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-medium text-neutral-400">
          <Bookmark className="size-3.5 text-amber-400" />
          <span>Reading Vault</span>
        </div>
        {activeItems.length < items.length ? (
          <button
            type="button"
            onClick={restoreAll}
            className="text-[11px] font-medium text-sky-400 hover:underline"
          >
            Restore ({items.length - activeItems.length})
          </button>
        ) : (
          <VelocityWidgetBadge className="text-amber-400 border-amber-500/25 bg-amber-500/10">
            {activeItems.filter((i) => i.unread).length} unread
          </VelocityWidgetBadge>
        )}
      </div>

      <div className="mt-2 space-y-1.5">
        {activeItems.length === 0 ? (
          <div className="py-6 text-center text-xs text-neutral-400">
            Vault cleared. Click Restore above to reload sample links.
          </div>
        ) : (
          activeItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-2 rounded-lg border border-black/[0.06] dark:border-white/[0.07] bg-black/[0.02] dark:bg-white/[0.03] px-2.5 py-1.5"
            >
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className={cn(
                    "size-1.5 rounded-full shrink-0",
                    item.unread ? "bg-amber-400" : "bg-neutral-500/40"
                  )}
                />
                <span className="text-xs font-medium text-neutral-900 dark:text-white truncate">
                  {item.title}
                </span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="rounded px-1.5 py-0.5 text-[10px] font-medium bg-black/[0.05] dark:bg-white/10 text-neutral-500 dark:text-neutral-300">
                  {item.tag}
                </span>
                <a
                  href={item.url}
                  aria-label={`Open ${item.title}`}
                  className="p-1 text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
                >
                  <ExternalLink className="size-3" />
                </a>
                <button
                  type="button"
                  onClick={() => toggleArchive(item.id)}
                  aria-label={`Archive ${item.title}`}
                  className="p-1 text-neutral-400 hover:text-emerald-400"
                >
                  <Archive className="size-3" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </VelocityWidget>
  )
}
