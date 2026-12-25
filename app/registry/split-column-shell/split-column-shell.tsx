"use client"
import * as React from "react"
export function SplitColumnShell() {
  const [collapsed, setCollapsed] = React.useState(false)
  return (
    <div className="flex w-full max-w-md overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-xs">
      <div className={`border-r border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-3 transition-all ${collapsed ? "w-12" : "w-36"}`}>
        <button type="button" onClick={() => setCollapsed((c) => !c)} className="font-mono text-[11px] text-zinc-500">{collapsed ? "→" : "← Nav"}</button>
      </div>
      <div className="flex-1 p-4 text-zinc-500">Main workspace canvas</div>
    </div>
  )
}
