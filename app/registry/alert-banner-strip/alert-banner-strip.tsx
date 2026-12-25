"use client"
import * as React from "react"
import { X } from "lucide-react"
export function AlertBannerStrip() {
  const [visible, setVisible] = React.useState(true)
  if (!visible) return <button type="button" onClick={() => setVisible(true)} className="text-xs text-zinc-500 underline">Show Banner</button>
  return (
    <div className="flex w-full max-w-md items-center justify-between rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-700 dark:text-amber-300">
      <span>Scheduled maintenance window: Sunday 02:00 UTC</span>
      <button type="button" aria-label="Dismiss alert" onClick={() => setVisible(false)}><X className="h-3.5 w-3.5" /></button>
    </div>
  )
}
