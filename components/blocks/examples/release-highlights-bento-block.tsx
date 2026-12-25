"use client"

import * as React from "react"
import { ArrowUpRight, Layers, ShieldCheck, Sparkles, Zap } from "lucide-react"

const RELEASES = [
  { id: "v2.4", title: "3D & WebGL Gallery", tag: "45 Elements", icon: Layers, summary: "GPU-safe Three.js, R3F, and OGL primitives with viewport-aware context guards." },
  { id: "v2.3", title: "Velocity MCP v2", tag: "52 Categories", icon: Sparkles, summary: "Instant component search, prop schemas, and install plans for AI coding assistants." },
  { id: "v2.2", title: "Zero-Lock CLI", tag: "TSX Source", icon: Zap, summary: "Install any block or primitive directly into your app with npx velocity-ui@latest add." },
  { id: "v2.1", title: "Enterprise Audit", tag: "SOC2 Ready", icon: ShieldCheck, summary: "Semantic light/dark tokens and keyboard-accessible primitives across every category." },
]

export default function ReleaseHighlightsBentoBlock({ variant = "Default" }: { variant?: string }) {
  const [active, setActive] = React.useState(RELEASES[0].id)

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 sm:p-8 text-zinc-950 dark:text-zinc-50"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Velocity Changelog
          </span>
          <h2 className="mt-1 text-2xl font-bold tracking-tight">Recent Platform Releases</h2>
        </div>
        <span className="rounded-full border border-zinc-200 dark:border-zinc-800 px-3 py-1 text-xs text-zinc-500">
          Viewing {active}
        </span>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {RELEASES.map((item) => {
          const Icon = item.icon
          const selected = active === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(item.id)}
              className={`group rounded-2xl border p-5 text-left transition ${
                selected
                  ? "border-emerald-500/60 bg-emerald-500/5"
                  : "border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs font-mono text-zinc-500">
                  <Icon className="h-4 w-4 text-emerald-500" />
                  {item.id} · {item.tag}
                </span>
                <ArrowUpRight className="h-4 w-4 text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-100 transition" />
              </div>
              <h3 className="mt-3 text-base font-semibold">{item.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">{item.summary}</p>
            </button>
          )
        })}
      </div>
    </section>
  )
}
