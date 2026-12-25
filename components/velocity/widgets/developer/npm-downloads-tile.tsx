"use client"

import * as React from "react"
import { Package } from "lucide-react"
import { VelocityWidget, VelocityWidgetBadge, type VelocityWidgetSurface } from "../_core"

const PACKAGES = [
  { name: "velocity-ui", downloads: "124.8k", version: "v2.4.0", pts: [22, 31, 39, 44, 52, 66] },
  { name: "@velocity-ui-labs/mcp", downloads: "38.2k", version: "v0.1.0", pts: [12, 19, 28, 36, 49, 64] },
]

export interface NpmDownloadsTileProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function NpmDownloadsTile({ surface = "obsidian", className }: NpmDownloadsTileProps) {
  const [idx, setIdx] = React.useState(0)
  const pkg = PACKAGES[idx]
  const path = pkg.pts.map((y, i) => `${i === 0 ? "M" : "L"} ${i * 34} ${72 - y}`).join(" ")

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between gap-1">
        <button
          type="button"
          onClick={() => setIdx((i) => (i + 1) % PACKAGES.length)}
          className="inline-flex items-center gap-1 truncate text-[10px] font-bold hover:text-emerald-500"
        >
          <Package className="h-3.5 w-3.5 text-rose-500 shrink-0" />
          <span className="truncate">{pkg.name}</span>
        </button>
        <VelocityWidgetBadge className="font-mono text-[9px]">{pkg.version}</VelocityWidgetBadge>
      </div>

      <div className="my-auto">
        <div className="font-mono text-3xl font-bold tracking-tight">{pkg.downloads}</div>
        <div className="text-[10px] text-zinc-500">weekly downloads</div>
      </div>

      <svg viewBox="0 0 170 42" className="h-10 w-full overflow-visible">
        <path d={path} fill="none" stroke="#10b981" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </VelocityWidget>
  )
}
