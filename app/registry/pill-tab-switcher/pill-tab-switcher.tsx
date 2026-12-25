"use client"
import * as React from "react"

const TABS = ["Overview", "Props", "Tokens", "Examples"]

export function PillTabSwitcher() {
  const [active, setActive] = React.useState(TABS[0])
  return (
    <div role="tablist" aria-label="Component sections" className="inline-flex rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-1 text-xs">
      {TABS.map((t) => (
        <button key={t} type="button" role="tab" aria-selected={active === t} onClick={() => setActive(t)} className={`rounded-full px-3.5 py-1.5 font-medium transition ${active === t ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-sm" : "text-zinc-500"}`}>
          {t}
        </button>
      ))}
    </div>
  )
}
