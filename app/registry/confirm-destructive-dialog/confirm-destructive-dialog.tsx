"use client"

import * as React from "react"
import { AlertTriangle } from "lucide-react"

export function ConfirmDestructiveDialog({ target = "velocity-prod" }: { target?: string }) {
  const [typed, setTyped] = React.useState("")
  const [deleted, setDeleted] = React.useState(false)

  const matches = typed.trim() === target

  return (
    <div className="w-full max-w-sm space-y-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 text-zinc-950 dark:text-zinc-50">
      <div className="flex items-center gap-2 text-rose-500">
        <AlertTriangle className="h-4 w-4" />
        <h3 className="text-sm font-semibold">Delete Workspace</h3>
      </div>
      <p className="text-xs text-zinc-500">
        Type <span className="font-mono font-semibold text-zinc-900 dark:text-zinc-100">{target}</span> to confirm permanent deletion.
      </p>
      <input
        value={typed}
        onChange={(e) => {
          setTyped(e.target.value)
          setDeleted(false)
        }}
        placeholder={target}
        aria-label="Confirm workspace name"
        className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-transparent px-3 py-2 font-mono text-xs outline-none"
      />
      <button
        type="button"
        disabled={!matches}
        onClick={() => setDeleted(true)}
        className="w-full rounded-xl bg-rose-600 py-2 text-xs font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-40"
      >
        {deleted ? "Workspace Deleted" : "Confirm Delete"}
      </button>
    </div>
  )
}
