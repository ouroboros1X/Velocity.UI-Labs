"use client"

import * as React from "react"
import { Power, Shield } from "lucide-react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

export interface VpnTunnelSwitchProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function VpnTunnelSwitch({ surface = "obsidian", className }: VpnTunnelSwitchProps) {
  const [connected, setConnected] = React.useState(true)

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between text-[10px]">
        <span className="inline-flex items-center gap-1 font-semibold">
          <Shield className={cn("h-3.5 w-3.5", connected ? "text-emerald-500" : "text-zinc-400")} />
          WireGuard
        </span>
        <span className={cn("font-mono font-bold", connected ? "text-emerald-500" : "text-zinc-500")}>
          {connected ? "SECURE" : "OFF"}
        </span>
      </div>

      <button
        type="button"
        aria-label={connected ? "Disconnect VPN" : "Connect VPN"}
        onClick={() => setConnected((c) => !c)}
        className={cn(
          "mx-auto my-auto flex h-16 w-16 items-center justify-center rounded-full border-4 transition-all",
          connected
            ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-500 shadow-[0_0_24px_rgba(16,185,129,0.3)]"
            : "border-zinc-300 dark:border-zinc-700 bg-zinc-100 dark:bg-white/[0.04] text-zinc-500",
        )}
      >
        <Power className="h-7 w-7" />
      </button>

      <div className="text-center">
        <div className="text-[10px] font-semibold">Singapore · 10.64.0.18</div>
        <div className="font-mono text-[9px] text-zinc-500">
          {connected ? "↑ 48 Mbps · ↓ 312 Mbps" : "Disconnected"}
        </div>
      </div>
    </VelocityWidget>
  )
}
