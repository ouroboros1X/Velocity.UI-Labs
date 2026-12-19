"use client"

import * as React from "react"
import { Search } from "lucide-react"

export interface CommandPalettePreviewProps extends React.HTMLAttributes<HTMLDivElement> {}

const COMMANDS = [
  { id: "new", label: "Create New Component", group: "Registry", key: "C" },
  { id: "mcp", label: "Inspect MCP Schema", group: "Tools", key: "M" },
  { id: "theme", label: "Toggle Color Mode", group: "Preferences", key: "T" },
  { id: "docs", label: "Open Documentation", group: "Navigation", key: "D" },
]

/** Self-contained interactive command palette filtering grouped actions with keyboard arrow navigation. */
export function CommandPalettePreview({ className, ...props }: CommandPalettePreviewProps) {
  const [query, setQuery] = React.useState("")
  const [activeIdx, setActiveIdx] = React.useState(0)
  const [picked, setPicked] = React.useState<string | null>(null)

  const list = COMMANDS.filter((c) => c.label.toLowerCase().includes(query.toLowerCase()))

  return (
    <div
      className={[
        "mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-lg dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div className="flex items-center gap-2 border-b border-neutral-200 px-3.5 py-2.5 dark:border-neutral-800">
        <Search className="size-4 text-neutral-400" />
        <input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setActiveIdx(0)
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") setActiveIdx((i) => Math.min(list.length - 1, i + 1))
            if (e.key === "ArrowUp") setActiveIdx((i) => Math.max(0, i - 1))
            if (e.key === "Enter" && list[activeIdx]) setPicked(list[activeIdx].label)
          }}
          placeholder="Type a command..."
          className="flex-1 bg-transparent text-xs outline-none"
        />
        <kbd className="rounded bg-neutral-100 px-1.5 py-0.5 font-mono text-[10px] text-neutral-500 dark:bg-neutral-900">
          ESC
        </kbd>
      </div>

      <ul className="p-1.5">
        {list.map((c, idx) => (
          <li key={c.id}>
            <button
              type="button"
              onMouseEnter={() => setActiveIdx(idx)}
              onClick={() => setPicked(c.label)}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs transition ${
                idx === activeIdx
                  ? "bg-sky-500/10 text-sky-600 dark:text-sky-300"
                  : "text-neutral-700 dark:text-neutral-300"
              }`}
            >
              <span>{c.label}</span>
              <span className="font-mono text-[10px] text-neutral-400">{c.group} · ⌘{c.key}</span>
            </button>
          </li>
        ))}
      </ul>

      {picked ? (
        <div className="border-t border-neutral-200 px-3.5 py-1.5 text-[11px] text-emerald-600 dark:border-neutral-800 dark:text-emerald-400">
          Executed: {picked}
        </div>
      ) : null}
    </div>
  )
}
