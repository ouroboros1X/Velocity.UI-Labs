"use client"

import * as React from "react"

const ENDPOINTS = [
  { path: "/api/r/[slug]", method: "GET", p50: "11ms", p99: "34ms" },
  { path: "/api/mcp/search", method: "POST", p50: "18ms", p99: "52ms" },
  { path: "/api/blocks/preview", method: "GET", p50: "22ms", p99: "61ms" },
]

export default function ApiEndpointsLatencyBlock({ variant = "Default" }: { variant?: string }) {
  const [sortBy, setSortBy] = React.useState<"p50" | "p99">("p50")

  return (
    <section data-variant={variant} className="mx-auto w-full max-w-3xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold">API Endpoint Latency</h2>
        <button type="button" onClick={() => setSortBy((s) => (s === "p50" ? "p99" : "p50"))} className="rounded-lg border border-zinc-200 dark:border-zinc-800 px-2.5 py-1 font-mono text-xs">
          Metric: {sortBy}
        </button>
      </div>
      <div className="divide-y divide-zinc-200 dark:divide-zinc-800 text-xs font-mono">
        {ENDPOINTS.map((ep) => (
          <div key={ep.path} className="flex items-center justify-between py-3">
            <span><strong className="text-emerald-500 mr-2">{ep.method}</strong>{ep.path}</span>
            <span>{ep[sortBy]}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
