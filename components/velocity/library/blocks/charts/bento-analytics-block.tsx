"use client"

import * as React from "react"
import { Activity, Globe, Server, Zap } from "lucide-react"

export type BentoAnalyticsBlockVariant = "Grid" | "Compact"

export interface BentoAnalyticsBlockProps {
  variant?: BentoAnalyticsBlockVariant
  className?: string
}

const LATENCY_BARS = [18, 22, 19, 15, 28, 24, 14, 16, 12, 17, 15, 13]

/** Asymmetric 4-tile telemetry bento combining SVG sparkline chart, regional latency table, uptime strip and throughput readout. */
export function BentoAnalyticsBlock({ variant = "Grid", className }: BentoAnalyticsBlockProps) {
  const [region, setRegion] = React.useState("iad1")
  const points = LATENCY_BARS.map((v, i) => `${(i / (LATENCY_BARS.length - 1)) * 100},${36 - v}`).join(" ")

  return (
    <section
      className={[
        "grid w-full gap-3",
        variant === "Compact" ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1 md:grid-cols-3",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {/* Tile 1: Wide Latency Sparkline */}
      <div className="md:col-span-2 rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="size-4 text-sky-500" />
            <h3 className="text-xs font-semibold text-neutral-900 dark:text-neutral-100">Edge P95 Latency</h3>
          </div>
          <span className="font-mono text-xs font-bold text-emerald-500">14ms avg</span>
        </div>
        <svg viewBox="0 0 100 40" className="mt-4 h-20 w-full overflow-visible">
          <polyline fill="none" stroke="#38bdf8" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" points={points} />
        </svg>
      </div>

      {/* Tile 2: Region Selector */}
      <div className="rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950">
        <div className="flex items-center gap-2">
          <Globe className="size-4 text-purple-500" />
          <h3 className="text-xs font-semibold text-neutral-900 dark:text-neutral-100">Active POP</h3>
        </div>
        <div className="mt-3 space-y-1.5">
          {[
            { id: "iad1", name: "US East", ms: "11ms" },
            { id: "fra1", name: "Frankfurt", ms: "18ms" },
            { id: "sin1", name: "Singapore", ms: "24ms" },
          ].map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setRegion(r.id)}
              className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs transition ${
                region === r.id
                  ? "bg-sky-500/10 font-semibold text-sky-600 dark:text-sky-300"
                  : "text-neutral-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-900"
              }`}
            >
              <span>{r.name}</span>
              <span className="font-mono">{r.ms}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Tile 3: Uptime Strip */}
      <div className="rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
            <Server className="size-3.5 text-emerald-500" />
            30d Uptime
          </span>
          <span className="font-mono text-xs font-bold text-emerald-500">99.99%</span>
        </div>
        <div className="mt-4 flex gap-1">
          {Array.from({ length: 18 }, (_, i) => (
            <span
              key={i}
              className={`h-6 flex-1 rounded-sm ${i === 11 ? "bg-amber-400" : "bg-emerald-500/80"}`}
            />
          ))}
        </div>
      </div>

      {/* Tile 4: Throughput */}
      <div className="md:col-span-2 flex items-center justify-between rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-900 dark:text-neutral-100">
            <Zap className="size-3.5 text-amber-500" />
            Requests / sec ({region})
          </span>
          <p className="mt-1 text-[11px] text-neutral-500">Zero dropped frames across worker pool</p>
        </div>
        <span className="font-mono text-2xl font-bold text-neutral-900 dark:text-neutral-100">14,820</span>
      </div>
    </section>
  )
}
