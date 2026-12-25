"use client"

import * as React from "react"

const HEADINGS = ["Introduction", "Installation", "API Props", "Accessibility"]

export function FloatingTocRail() {
  const [active, setActive] = React.useState(HEADINGS[0])

  return (
    <nav aria-label="On this page" className="w-52 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 text-xs text-zinc-950 dark:text-zinc-50">
      <div className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">On This Page</div>
      <ul className="space-y-1">
        {HEADINGS.map((h) => (
          <li key={h}>
            <button
              type="button"
              onClick={() => setActive(h)}
              className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left transition ${
                active === h ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-medium" : "text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900"
              }`}
            >
              {h}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}
