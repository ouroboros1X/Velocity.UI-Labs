"use client"

import * as React from "react"
import { Play } from "lucide-react"

export type GraphQLExplorerBlockVariant = "Split" | "Stacked"

export interface GraphQLExplorerBlockProps {
  variant?: GraphQLExplorerBlockVariant
  className?: string
}

const PRESETS = [
  {
    id: "registry",
    label: "Registry",
    query: `query GetRegistry {\n  registry(limit: 3) {\n    name\n    category\n  }\n}`,
    response: `{\n  "data": {\n    "registry": [\n      { "name": "globe-3d", "category": "Data" },\n      { "name": "credit-card-3d", "category": "3D" }\n    ]\n  }\n}`,
  },
  {
    id: "metrics",
    label: "Metrics",
    query: `query GetMetrics {\n  uptime(window: "30d") {\n    p95Ms\n    ratio\n  }\n}`,
    response: `{\n  "data": {\n    "uptime": { "p95Ms": 14, "ratio": 0.9998 }\n  }\n}`,
  },
] as const

/** Interactive GraphQL query explorer with preset selector, run execution and JSON response pane. */
export function GraphQLExplorerBlock({ variant = "Split", className }: GraphQLExplorerBlockProps) {
  const [presetIdx, setPresetIdx] = React.useState(0)
  const [ranCount, setRanCount] = React.useState(1)
  const active = PRESETS[presetIdx] ?? PRESETS[0]

  return (
    <section
      className={[
        "w-full overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-950 text-neutral-100 dark:border-neutral-800",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-800 px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          {PRESETS.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPresetIdx(idx)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                presetIdx === idx ? "bg-sky-500/20 text-sky-300" : "text-neutral-400 hover:bg-neutral-900"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setRanCount((c) => c + 1)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 px-3 py-1 text-xs font-semibold text-white hover:bg-sky-600"
        >
          <Play className="size-3" />
          Run #{ranCount}
        </button>
      </div>

      <div className={variant === "Stacked" ? "divide-y divide-neutral-800" : "grid grid-cols-1 divide-y divide-neutral-800 md:grid-cols-2 md:divide-x md:divide-y-0"}>
        <pre className="overflow-x-auto p-4 font-mono text-xs text-sky-200">{active.query}</pre>
        <pre className="overflow-x-auto bg-black/40 p-4 font-mono text-xs text-emerald-300">{active.response}</pre>
      </div>
    </section>
  )
}
