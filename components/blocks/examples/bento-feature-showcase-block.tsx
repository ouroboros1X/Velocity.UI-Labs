"use client"

import * as React from "react"
import { Cpu, Globe, Layers, ShieldCheck } from "lucide-react"

const FEATURES = [
  { title: "Edge Routing", metric: "14ms p95", desc: "Automatic multi-region failover with zero-config TLS.", icon: Globe },
  { title: "Zero-Lock Registry", metric: "100% Source", desc: "Copy-paste React + TSX directly into your repository.", icon: Layers },
  { title: "SOC2 Controls", metric: "AES-256", desc: "Audit-ready role permissions and session policies.", icon: ShieldCheck },
  { title: "AI-Native MCP", metric: "5 Tools", desc: "Discover, inspect, and install components from any agent.", icon: Cpu },
]

export default function BentoFeatureShowcaseBlock({ variant = "Grid" }: { variant?: string }) {
  const [selected, setSelected] = React.useState(0)

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 sm:p-8 text-zinc-950 dark:text-zinc-50"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Platform Architecture
          </span>
          <h2 className="mt-1 text-2xl font-bold tracking-tight">Built for production teams</h2>
        </div>
        <span className="rounded-full border border-zinc-200 dark:border-zinc-800 px-3 py-1 text-xs text-zinc-500">
          Selected: {FEATURES[selected].title}
        </span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {FEATURES.map((f, idx) => {
          const Icon = f.icon
          const active = idx === selected
          return (
            <button
              key={f.title}
              type="button"
              onClick={() => setSelected(idx)}
              className={`text-left rounded-2xl border p-5 transition-all ${
                active
                  ? "border-emerald-500 bg-emerald-500/5"
                  : "border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-700"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-100 dark:bg-zinc-900">
                  <Icon className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                </span>
                <span className="font-mono text-xs font-semibold text-zinc-500">{f.metric}</span>
              </div>
              <h3 className="text-base font-semibold">{f.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">{f.desc}</p>
            </button>
          )
        })}
      </div>
    </section>
  )
}
