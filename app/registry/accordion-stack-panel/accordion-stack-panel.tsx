"use client"

import * as React from "react"
import { ChevronDown } from "lucide-react"

const ITEMS = [
  { id: "a", title: "Zero-Lock Registry", body: "Copy clean TSX directly into your codebase." },
  { id: "b", title: "Velocity MCP", body: "Expose 1,400+ items to any AI coding assistant." },
]

export function AccordionStackPanel() {
  const [open, setOpen] = React.useState<string[]>(["a"])
  const toggle = (id: string) => setOpen((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))

  return (
    <div className="w-full max-w-sm space-y-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-xs text-zinc-950 dark:text-zinc-50">
      <div className="flex justify-end gap-2 text-[11px] text-zinc-500">
        <button type="button" onClick={() => setOpen(ITEMS.map((i) => i.id))} className="hover:underline">Expand all</button>
        <button type="button" onClick={() => setOpen([])} className="hover:underline">Collapse all</button>
      </div>
      {ITEMS.map((item) => (
        <div key={item.id} className="rounded-xl border border-zinc-200 dark:border-zinc-800">
          <button type="button" onClick={() => toggle(item.id)} className="flex w-full items-center justify-between px-3 py-2 font-semibold">
            {item.title}
            <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open.includes(item.id) ? "rotate-180" : ""}`} />
          </button>
          {open.includes(item.id) && <div className="border-t border-zinc-200 dark:border-zinc-800 px-3 py-2 text-zinc-500">{item.body}</div>}
        </div>
      ))}
    </div>
  )
}
