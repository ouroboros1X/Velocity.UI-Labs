"use client"
import * as React from "react"
import { Plus, X } from "lucide-react"

export function DialogQuickCreate() {
  const [open, setOpen] = React.useState(false)
  const [name, setName] = React.useState("")
  const [created, setCreated] = React.useState<string | null>(null)

  return (
    <div className="w-full max-w-xs text-xs">
      <button type="button" onClick={() => setOpen(true)} className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 dark:bg-zinc-100 px-4 py-2 font-semibold text-white dark:text-zinc-900">
        <Plus className="h-3.5 w-3.5" /> New Project
      </button>
      {open && (
        <div className="mt-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 space-y-3 shadow-lg">
          <div className="flex justify-between font-semibold"><span>Create Project</span><button type="button" aria-label="Close" onClick={() => setOpen(false)}><X className="h-3.5 w-3.5" /></button></div>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="velocity-app" aria-label="Project name" className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-transparent px-3 py-1.5 outline-none" />
          <button type="button" onClick={() => { setCreated(name || "velocity-app"); setOpen(false) }} className="w-full rounded-lg bg-emerald-600 py-1.5 font-semibold text-white">Create</button>
        </div>
      )}
      {created && <div className="mt-2 text-[11px] text-emerald-500">Created {created}</div>}
    </div>
  )
}
