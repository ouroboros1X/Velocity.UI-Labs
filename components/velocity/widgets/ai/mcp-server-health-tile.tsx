"use client"

import * as React from "react"
import { Plug, RefreshCw } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

export interface McpServerHealthTileProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function McpServerHealthTile({ surface = "obsidian", className }: McpServerHealthTileProps) {
  const [pingMs, setPingMs] = React.useState(18)
  const [pinging, setPinging] = React.useState(false)

  const checkPing = () => {
    setPinging(true)
    window.setTimeout(() => {
      setPingMs((prev) => 12 + ((prev * 5) % 19))
      setPinging(false)
    }, 500)
  }

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold">
          <Plug className="h-3.5 w-3.5 text-emerald-500" />
          Velocity MCP
        </span>
        <VelocityWidgetAction aria-label="Ping MCP server" onClick={checkPing} className="h-6 w-6">
          <RefreshCw className={cn("h-3 w-3", pinging && "animate-spin text-emerald-500")} />
        </VelocityWidgetAction>
      </div>

      <div className="my-auto">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-500">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          stdio Ready
        </div>
        <div className="mt-2 font-mono text-2xl font-bold tracking-tight">{pingMs} ms</div>
        <div className="mt-0.5 text-[10px] text-zinc-500">5 tools · 52+ categories</div>
      </div>

      <div className="truncate font-mono text-[9px] text-zinc-500">@velocity-ui-labs/mcp</div>
    </VelocityWidget>
  )
}
