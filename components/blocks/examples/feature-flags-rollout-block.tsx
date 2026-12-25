"use client"

import * as React from "react"

const FLAGS = [
  { key: "webgl_viewport_guard", desc: "Lazy-mount 3D canvases when visible", pct: 100, enabled: true },
  { key: "mcp_v2_streaming", desc: "Stream registry payloads over stdio", pct: 50, enabled: true },
  { key: "edge_token_cache", desc: "Cache token validation at POPs", pct: 15, enabled: false },
]

export default function FeatureFlagsRolloutBlock({ variant = "Default" }: { variant?: string }) {
  const [flags, setFlags] = React.useState(FLAGS)

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-3xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50 space-y-4"
    >
      <div>
        <h2 className="text-base font-semibold">Feature Flag Rollouts</h2>
        <p className="text-xs text-zinc-500">Adjust progressive traffic percentages and toggle kill switches.</p>
      </div>
      <div className="space-y-3">
        {flags.map((f, idx) => (
          <div key={f.key} className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-2.5 text-xs">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-mono font-semibold">{f.key}</div>
                <div className="text-[11px] text-zinc-500">{f.desc}</div>
              </div>
              <button
                type="button"
                onClick={() => setFlags((p) => p.map((item, i) => (i === idx ? { ...item, enabled: !item.enabled } : item)))}
                className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                  f.enabled ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400" : "bg-zinc-200 dark:bg-zinc-800 text-zinc-500"
                }`}
              >
                {f.enabled ? "Enabled" : "Paused"}
              </button>
            </div>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min={0}
                max={100}
                value={f.pct}
                aria-label={`${f.key} rollout percentage`}
                onChange={(e) => setFlags((p) => p.map((item, i) => (i === idx ? { ...item, pct: Number(e.target.value) } : item)))}
                className="w-full accent-zinc-900 dark:accent-zinc-100"
              />
              <span className="w-10 text-right font-mono">{f.pct}%</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
