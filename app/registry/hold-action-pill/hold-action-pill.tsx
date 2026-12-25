"use client"

import * as React from "react"
import { Loader2 } from "lucide-react"

export function HoldActionPill() {
  const [loading, setLoading] = React.useState(false)

  return (
    <button
      type="button"
      onClick={() => {
        setLoading(true)
        setTimeout(() => setLoading(false), 900)
      }}
      className="inline-flex items-center gap-2 rounded-full bg-zinc-900 dark:bg-zinc-100 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-900"
    >
      {loading && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
      {loading ? "Syncing..." : "Sync Registry"}
    </button>
  )
}
