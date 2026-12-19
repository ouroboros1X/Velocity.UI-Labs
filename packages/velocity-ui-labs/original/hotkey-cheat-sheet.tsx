"use client"

import * as React from "react"
import { Search } from "lucide-react"

export interface HotkeyCheatSheetProps extends React.HTMLAttributes<HTMLDivElement> {}

const BINDINGS = [
  { group: "Navigation", action: "Open Command Palette", keys: ["⌘", "K"] },
  { group: "Navigation", action: "Jump to Documentation", keys: ["G", "D"] },
  { group: "Editing", action: "Copy Component TSX", keys: ["⌘", "⇧", "C"] },
  { group: "Editing", action: "Toggle Dark Theme", keys: ["⌘", "J"] },
]

/** Searchable keyboard shortcut cheat sheet displaying styled keycap combinations. */
export function HotkeyCheatSheet({ className, ...props }: HotkeyCheatSheetProps) {
  const [query, setQuery] = React.useState("")
  const filtered = BINDINGS.filter(
    (b) => b.action.toLowerCase().includes(query.toLowerCase()) || b.group.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div
      className={[
        "mx-auto w-full max-w-md rounded-2xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div className="flex items-center gap-2 rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2 dark:border-neutral-800 dark:bg-neutral-900">
        <Search className="size-3.5 text-neutral-400" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter shortcuts..."
          className="w-full bg-transparent text-xs outline-none"
        />
      </div>

      <ul className="mt-3 divide-y divide-neutral-200 dark:divide-neutral-800">
        {filtered.map((b) => (
          <li key={b.action} className="flex items-center justify-between py-2.5 text-xs">
            <div>
              <p className="font-medium text-neutral-900 dark:text-neutral-100">{b.action}</p>
              <span className="text-[10px] text-neutral-500">{b.group}</span>
            </div>
            <div className="flex gap-1">
              {b.keys.map((k) => (
                <kbd
                  key={k}
                  className="rounded-md border border-neutral-300 bg-neutral-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-neutral-800 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200"
                >
                  {k}
                </kbd>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
