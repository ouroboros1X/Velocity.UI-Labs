"use client"

import * as React from "react"
import { BellOff, Moon, Lock, WifiOff } from "lucide-react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const CONTROLS = [
  { id: "dnd", label: "Do Not Disturb", Icon: BellOff, activeColor: "border-violet-500/50 bg-violet-500/15 text-violet-400" },
  { id: "dim", label: "Dim Lights", Icon: Moon, activeColor: "border-amber-500/50 bg-amber-500/15 text-amber-400" },
  { id: "lock", label: "Focus Lock", Icon: Lock, activeColor: "border-emerald-500/50 bg-emerald-500/15 text-emerald-400" },
  { id: "offline", label: "Airplane Mode", Icon: WifiOff, activeColor: "border-sky-500/50 bg-sky-500/15 text-sky-400" },
]

export interface FocusModeSwitchesProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function FocusModeSwitches({ surface = "obsidian", className }: FocusModeSwitchesProps) {
  const [active, setActive] = React.useState<Record<string, boolean>>({
    dnd: true,
    dim: false,
    lock: true,
    offline: false,
  })

  const enabledCount = Object.values(active).filter(Boolean).length

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold">Quick Environment</span>
        <span className="font-mono text-[10px] text-zinc-500">{enabledCount} of 4 active</span>
      </div>

      <div className="my-auto grid grid-cols-2 gap-2.5 pt-2">
        {CONTROLS.map(({ id, label, Icon, activeColor }) => {
          const on = active[id]
          return (
            <button
              key={id}
              type="button"
              aria-pressed={on}
              onClick={() => setActive((prev) => ({ ...prev, [id]: !prev[id] }))}
              className={cn(
                "flex items-center justify-between rounded-2xl border px-3.5 py-3 text-left transition",
                on
                  ? activeColor
                  : "border-black/[0.06] dark:border-white/[0.08] bg-zinc-50/70 dark:bg-white/[0.03] text-zinc-500 hover:border-black/20 dark:hover:border-white/20",
              )}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <Icon className="h-4 w-4 shrink-0" />
                <span className="truncate text-xs font-semibold text-zinc-900 dark:text-zinc-100">{label}</span>
              </div>
              <span className="font-mono text-[10px] font-bold">{on ? "ON" : "OFF"}</span>
            </button>
          )
        })}
      </div>
    </VelocityWidget>
  )
}
