"use client"

import * as React from "react"
import { MoreVertical, Pin, Share2, Star } from "lucide-react"

export function PopoverQuickActions() {
  const [open, setOpen] = React.useState(false)
  const [pinned, setPinned] = React.useState(false)
  const [starred, setStarred] = React.useState(true)

  React.useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false) }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <div className="relative inline-flex flex-col items-center">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs font-medium hover:bg-zinc-100 dark:hover:bg-zinc-900"
      >
        <MoreVertical className="h-3.5 w-3.5" />
        Quick Actions
      </button>
      {open && (
        <div className="mt-2 w-44 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-1.5 shadow-lg text-xs">
          <button type="button" onClick={() => setPinned((p) => !p)} className="flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-900">
            <span className="flex items-center gap-2"><Pin className="h-3.5 w-3.5" /> Pin Item</span>
            <span>{pinned ? "On" : "Off"}</span>
          </button>
          <button type="button" onClick={() => setStarred((s) => !s)} className="flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-900">
            <span className="flex items-center gap-2"><Star className="h-3.5 w-3.5" /> Favorite</span>
            <span>{starred ? "On" : "Off"}</span>
          </button>
          <button type="button" onClick={() => setOpen(false)} className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-900">
            <Share2 className="h-3.5 w-3.5" /> Share Link
          </button>
        </div>
      )}
    </div>
  )
}
