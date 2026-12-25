"use client"

import * as React from "react"
import { ChevronRight, MoreHorizontal } from "lucide-react"

const SEGMENTS = ["Workspace", "Velocity UI", "Registry", "Components", "3D & WebGL", "Model Viewer"]

export function BreadcrumbCollapseTrail() {
  const [expanded, setExpanded] = React.useState(false)
  const [active, setActive] = React.useState("Model Viewer")

  const hidden = SEGMENTS.slice(1, -2)

  return (
    <nav aria-label="Breadcrumb" className="relative w-full max-w-md rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-3 text-xs text-zinc-950 dark:text-zinc-50">
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <button type="button" onClick={() => setActive(SEGMENTS[0])} className="text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100">
            {SEGMENTS[0]}
          </button>
        </li>
        <ChevronRight className="h-3.5 w-3.5 text-zinc-400" />
        <li className="relative">
          <button
            type="button"
            aria-label="Show collapsed path segments"
            onClick={() => setExpanded((e) => !e)}
            className="inline-flex items-center rounded-md border border-zinc-200 dark:border-zinc-800 px-1.5 py-0.5 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900"
          >
            <MoreHorizontal className="h-3.5 w-3.5" />
          </button>
          {expanded && (
            <div className="absolute left-0 top-7 z-20 w-40 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-1 shadow-lg">
              {hidden.map((seg) => (
                <button
                  key={seg}
                  type="button"
                  onClick={() => {
                    setActive(seg)
                    setExpanded(false)
                  }}
                  className="block w-full rounded-lg px-2.5 py-1.5 text-left text-xs hover:bg-zinc-100 dark:hover:bg-zinc-900"
                >
                  {seg}
                </button>
              ))}
            </div>
          )}
        </li>
        {SEGMENTS.slice(-2).map((seg) => (
          <React.Fragment key={seg}>
            <ChevronRight className="h-3.5 w-3.5 text-zinc-400" />
            <li>
              <button
                type="button"
                onClick={() => setActive(seg)}
                className={active === seg ? "font-semibold" : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"}
              >
                {seg}
              </button>
            </li>
          </React.Fragment>
        ))}
      </ol>
    </nav>
  )
}
