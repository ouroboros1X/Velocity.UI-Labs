"use client"

import * as React from "react"

const TABS = [
  { id: "cli", label: "Zero-Lock CLI", title: "Install directly into your repo", body: "Run npx velocity-ui@latest add to copy clean TSX with zero runtime lock-in." },
  { id: "mcp", label: "Velocity MCP", title: "AI-native component discovery", body: "Query 1,400+ entries, props, and install plans straight from your coding assistant." },
  { id: "3d", label: "3D & Shaders", title: "GPU-safe interactive scenes", body: "Viewport-aware WebGL and Three.js canvases built for smooth 60fps galleries." },
]

export default function ProductTourTabsBlock({ variant = "Default" }: { variant?: string }) {
  const [active, setActive] = React.useState(TABS[0].id)
  const current = TABS.find((t) => t.id === active) ?? TABS[0]

  return (
    <section data-variant={variant} className="mx-auto w-full max-w-4xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 sm:p-8 text-zinc-950 dark:text-zinc-50 space-y-5">
      <div className="flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setActive(t.id)}
            className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
              active === t.id ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "border border-zinc-200 dark:border-zinc-800 text-zinc-500"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-6">
        <h3 className="text-base font-bold">{current.title}</h3>
        <p className="mt-1.5 text-xs text-zinc-600 dark:text-zinc-400">{current.body}</p>
      </div>
    </section>
  )
}
