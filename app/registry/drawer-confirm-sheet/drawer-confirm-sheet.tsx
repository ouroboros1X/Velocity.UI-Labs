"use client"

import * as React from "react"
import { X } from "lucide-react"

export function DrawerConfirmSheet() {
  const [open, setOpen] = React.useState(false)
  const [saved, setSaved] = React.useState(false)

  return (
    <div className="w-full max-w-sm rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-xs text-zinc-950 dark:text-zinc-50">
      <button type="button" onClick={() => { setOpen(true); setSaved(false) }} className="rounded-xl bg-zinc-900 dark:bg-zinc-100 px-3.5 py-2 font-semibold text-white dark:text-zinc-900">
        {saved ? "Changes Published" : "Open Review Sheet"}
      </button>
      {open && (
        <div className="mt-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-4 space-y-3">
          <div className="flex items-center justify-between font-semibold">
            <span>Publish 12 Changes?</span>
            <button type="button" aria-label="Close sheet" onClick={() => setOpen(false)}><X className="h-3.5 w-3.5" /></button>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => { setSaved(true); setOpen(false) }} className="flex-1 rounded-lg bg-emerald-600 py-1.5 font-semibold text-white">Confirm</button>
            <button type="button" onClick={() => setOpen(false)} className="flex-1 rounded-lg border border-zinc-200 dark:border-zinc-700 py-1.5">Cancel</button>
          </div>
        </div>
      )}
    </div>
  )
}
