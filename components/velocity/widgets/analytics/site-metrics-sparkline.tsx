"use client"

import * as React from "react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const PROJECTS = {
  "velocity-ui": {
    pts: [34, 48, 41, 59, 64, 72, 86],
    kpis: [
      { label: "Bounce Rate", value: "37.07%" },
      { label: "Live Users", value: "36" },
      { label: "Pageviews", value: "689" },
      { label: "Avg Duration", value: "00:07:43" },
    ],
  },
  "velocity-docs": {
    pts: [28, 36, 44, 52, 58, 69, 79],
    kpis: [
      { label: "Bounce Rate", value: "29.14%" },
      { label: "Live Users", value: "54" },
      { label: "Pageviews", value: "1,420" },
      { label: "Avg Duration", value: "00:09:18" },
    ],
  },
  "velocity-cli": {
    pts: [18, 25, 39, 46, 51, 61, 74],
    kpis: [
      { label: "Bounce Rate", value: "41.80%" },
      { label: "Live Users", value: "19" },
      { label: "Pageviews", value: "312" },
      { label: "Avg Duration", value: "00:04:55" },
    ],
  },
}

export interface SiteMetricsSparklineProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function SiteMetricsSparkline({ surface = "obsidian", className }: SiteMetricsSparklineProps) {
  const [project, setProject] = React.useState<keyof typeof PROJECTS>("velocity-ui")
  const data = PROJECTS[project]
  const path = data.pts.map((y, i) => `${i === 0 ? "M" : "L"} ${i * 60} ${100 - y}`).join(" ")

  return (
    <VelocityWidget size="lg" surface={surface} className={cn("justify-between gap-3", className)}>
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold">Site Metrics</h3>
          <p className="text-[10px] text-zinc-500">Apr – Jun performance</p>
        </div>
        <select
          aria-label="Select project"
          value={project}
          onChange={(e) => setProject(e.target.value as keyof typeof PROJECTS)}
          className="rounded-full border border-black/[0.08] dark:border-white/[0.1] bg-zinc-100 dark:bg-zinc-900 px-3 py-1 font-mono text-xs font-semibold outline-none"
        >
          {Object.keys(PROJECTS).map((k) => (
            <option key={k} value={k}>
              {k}
            </option>
          ))}
        </select>
      </div>

      <div className="my-auto space-y-1">
        <svg viewBox="0 0 360 100" className="h-32 w-full overflow-visible">
          <defs>
            <linearGradient id="vel-site-spark" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={`${path} L 360 100 L 0 100 Z`} fill="url(#vel-site-spark)" />
          <path d={path} fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div className="flex justify-between font-mono text-[10px] text-zinc-500">
          <span>Apr</span>
          <span>May</span>
          <span>Jun</span>
        </div>
      </div>

      <div className="space-y-1.5">
        {data.kpis.map((row) => (
          <div
            key={row.label}
            className="flex items-center justify-between rounded-xl border border-black/[0.06] dark:border-white/[0.07] bg-zinc-50/70 dark:bg-white/[0.03] px-3 py-2 text-xs"
          >
            <span className="text-zinc-500">{row.label}</span>
            <span className="font-mono font-bold">{row.value}</span>
          </div>
        ))}
      </div>
    </VelocityWidget>
  )
}
