"use client"

import * as React from "react"
import { ShieldCheck, ShieldAlert } from "lucide-react"
import { VelocityWidget, VelocityWidgetBadge, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const MODES = ["Home", "Away", "Off"] as const

export interface HomeSecurityTileProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function HomeSecurityTile({ surface = "obsidian", className }: HomeSecurityTileProps) {
  const [mode, setMode] = React.useState<(typeof MODES)[number]>("Home")
  const armed = mode !== "Off"

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {armed ? (
            <ShieldCheck className="h-4 w-4 text-emerald-500" />
          ) : (
            <ShieldAlert className="h-4 w-4 text-amber-500" />
          )}
          <span className="text-xs font-bold">Home Security</span>
        </div>
        <VelocityWidgetBadge className={armed ? "text-emerald-500" : "text-amber-500"}>
          {armed ? "All Secured" : "Disarmed"}
        </VelocityWidgetBadge>
      </div>

      <div className="my-auto grid grid-cols-3 gap-2 pt-1">
        {MODES.map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={cn(
              "rounded-2xl border py-2.5 text-xs font-semibold transition",
              mode === m
                ? m === "Off"
                  ? "border-amber-500/50 bg-amber-500/15 text-amber-500"
                  : "border-emerald-500 bg-emerald-500 text-zinc-950"
                : "border-black/[0.06] dark:border-white/[0.08] text-zinc-500",
            )}
          >
            {m}
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between text-[10px] text-zinc-500">
        <span>4 doors · 6 windows closed</span>
        <span className="font-mono">Last event: 08:14 AM</span>
      </div>
    </VelocityWidget>
  )
}
