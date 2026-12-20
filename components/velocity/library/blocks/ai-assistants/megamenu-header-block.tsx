"use client"

import * as React from "react"
import { ChevronDown } from "lucide-react"

export type MegaMenuHeaderBlockVariant = "Full" | "Compact"

export interface MegaMenuHeaderBlockProps {
  variant?: MegaMenuHeaderBlockVariant
  className?: string
}

const MENUS = {
  Products: [
    { title: "Components", desc: "245+ accessible React primitives" },
    { title: "Shaders & 3D", desc: "Canvas2D backgrounds & 3D globes" },
    { title: "MCP Server", desc: "Direct AI agent component search" },
  ],
  Solutions: [
    { title: "SaaS Dashboards", desc: "Data tables, charts & billing" },
    { title: "AI Workspaces", desc: "Prompts, traces & subagents" },
    { title: "Design Systems", desc: "Tokenized dark & light themes" },
  ],
} as const

/** Top navigation header with expandable multi-column mega-menu dropdown panels. */
export function MegaMenuHeaderBlock({ variant = "Full", className }: MegaMenuHeaderBlockProps) {
  const [openMenu, setOpenMenu] = React.useState<"Products" | "Solutions" | null>("Products")

  return (
    <header
      className={[
        "w-full rounded-2xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="flex items-center justify-between gap-4">
        <span className="text-sm font-bold tracking-tight">Velocity Studio ({variant})</span>
        <nav className="flex items-center gap-2">
          {(["Products", "Solutions"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setOpenMenu((cur) => (cur === m ? null : m))}
              className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                openMenu === m
                  ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900"
                  : "text-neutral-600 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-900"
              }`}
            >
              <span>{m}</span>
              <ChevronDown className={`size-3.5 transition-transform ${openMenu === m ? "rotate-180" : ""}`} />
            </button>
          ))}
        </nav>
      </div>

      {openMenu ? (
        <div className="mt-3 grid grid-cols-1 gap-2 border-t border-neutral-200 pt-3 dark:border-neutral-800 sm:grid-cols-3">
          {MENUS[openMenu].map((item) => (
            <div key={item.title} className="rounded-xl border border-neutral-200/80 p-3 hover:bg-neutral-50 dark:border-neutral-800 dark:hover:bg-neutral-900">
              <p className="text-xs font-semibold">{item.title}</p>
              <p className="mt-0.5 text-[11px] text-neutral-500">{item.desc}</p>
            </div>
          ))}
        </div>
      ) : null}
    </header>
  )
}
