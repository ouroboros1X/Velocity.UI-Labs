"use client"

import * as React from "react"

export function CommandKbdHint() {
  const [pressed, setPressed] = React.useState(false)

  return (
    <button
      type="button"
      onClick={() => setPressed((p) => !p)}
      className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2 text-xs text-zinc-950 dark:text-zinc-50"
    >
      <span>{pressed ? "Palette Open" : "Open Search"}</span>
      <span className="flex gap-1 font-mono text-[11px]">
        <kbd className="rounded border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-1.5 py-0.5">⌘</kbd>
        <kbd className="rounded border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-1.5 py-0.5">K</kbd>
      </span>
    </button>
  )
}
