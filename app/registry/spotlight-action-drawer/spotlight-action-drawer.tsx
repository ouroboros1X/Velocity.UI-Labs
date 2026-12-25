"use client"

import * as React from "react"
import { Command, FileCode2, Layers, Search, Sparkles, Terminal } from "lucide-react"

export interface SpotlightActionItem {
  id: string
  label: string
  category: "Navigation" | "Actions" | "Docs"
  shortcut?: string
}

const DEFAULT_ITEMS: SpotlightActionItem[] = [
  { id: "new-block", label: "Create Velocity Block", category: "Actions", shortcut: "B" },
  { id: "open-mcp", label: "Open Velocity MCP Inspector", category: "Navigation", shortcut: "M" },
  { id: "copy-cli", label: "Copy npx velocity-ui add", category: "Actions", shortcut: "C" },
  { id: "docs-tokens", label: "Browse Design Tokens", category: "Docs", shortcut: "T" },
  { id: "docs-3d", label: "Explore 3D & WebGL Gallery", category: "Navigation", shortcut: "3" },
]

export function SpotlightActionDrawer({ items = DEFAULT_ITEMS }: { items?: SpotlightActionItem[] }) {
  const [query, setQuery] = React.useState("")
  const [activeCat, setActiveCat] = React.useState<string>("All")
  const [selectedIdx, setSelectedIdx] = React.useState(0)
  const [lastRun, setLastRun] = React.useState<string | null>(null)

  const filtered = React.useMemo(() => {
    return items.filter((item) => {
      const catOk = activeCat === "All" || item.category === activeCat
      const qOk = !query.trim() || item.label.toLowerCase().includes(query.toLowerCase())
      return catOk && qOk
    })
  }, [items, activeCat, query])

  React.useEffect(() => {
    setSelectedIdx(0)
  }, [query, activeCat])

  const iconFor = (cat: SpotlightActionItem["category"]) => {
    if (cat === "Actions") return <Sparkles className="h-3.5 w-3.5 text-amber-500" />
    if (cat === "Docs") return <FileCode2 className="h-3.5 w-3.5 text-sky-500" />
    return <Layers className="h-3.5 w-3.5 text-emerald-500" />
  }

  return (
    <div className="w-full max-w-md rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 shadow-lg overflow-hidden">
      <div className="flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-800 px-3.5 py-2.5">
        <Search className="h-4 w-4 text-zinc-400" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault()
              setSelectedIdx((i) => Math.min(filtered.length - 1, i + 1))
            } else if (e.key === "ArrowUp") {
              e.preventDefault()
              setSelectedIdx((i) => Math.max(0, i - 1))
            } else if (e.key === "Enter" && filtered[selectedIdx]) {
              setLastRun(filtered[selectedIdx].label)
            }
          }}
          placeholder="Type a command or search..."
          aria-label="Search spotlight actions"
          className="w-full bg-transparent text-sm outline-none placeholder:text-zinc-400"
        />
        <span className="inline-flex items-center gap-1 rounded border border-zinc-200 dark:border-zinc-800 px-1.5 py-0.5 text-[10px] font-mono text-zinc-500">
          <Command className="h-2.5 w-2.5" />K
        </span>
      </div>
      <div className="flex gap-1.5 border-b border-zinc-200 dark:border-zinc-800 px-3.5 py-2">
        {["All", "Actions", "Navigation", "Docs"].map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCat(cat)}
            className={`rounded-full px-2.5 py-0.5 text-xs font-medium transition ${
              activeCat === cat
                ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                : "text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="max-h-56 overflow-y-auto p-1.5">
        {filtered.length === 0 ? (
          <div className="py-6 text-center text-xs text-zinc-500">No matching actions.</div>
        ) : (
          filtered.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onMouseEnter={() => setSelectedIdx(idx)}
              onClick={() => setLastRun(item.label)}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition ${
                idx === selectedIdx ? "bg-zinc-100 dark:bg-zinc-900" : ""
              }`}
            >
              <span className="flex items-center gap-2.5 font-medium">
                {iconFor(item.category)}
                {item.label}
              </span>
              {item.shortcut && (
                <kbd className="rounded border border-zinc-200 dark:border-zinc-800 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500">
                  {item.shortcut}
                </kbd>
              )}
            </button>
          ))
        )}
      </div>
      <div className="flex items-center justify-between border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 px-3.5 py-2 text-[11px] text-zinc-500">
        <span className="flex items-center gap-1.5">
          <Terminal className="h-3 w-3" />
          {lastRun ? `Executed: ${lastRun}` : "Use ↑ ↓ and Enter"}
        </span>
        <span>{filtered.length} items</span>
      </div>
    </div>
  )
}
