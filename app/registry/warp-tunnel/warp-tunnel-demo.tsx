"use client"

import * as React from "react"
import { WarpTunnel, type WarpTunnelMode } from "@/components/spectrumui/warp-tunnel"

const modes: WarpTunnelMode[] = [
  "lightspeed",
  "perspective-grid",
  "vortex",
  "canyon",
  "neural-tunnel",
  "glitter",
]

export default function WarpTunnelDemo() {
  const [mode, setMode] = React.useState<WarpTunnelMode>("lightspeed")

  return (
    <div className="w-full space-y-3">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {modes.map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`rounded-full px-3 py-1 text-xs font-medium capitalize transition ${
              mode === m
                ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900"
                : "border border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-900"
            }`}
          >
            {m}
          </button>
        ))}
      </div>
      <WarpTunnel mode={mode} className="h-80 w-full rounded-2xl border border-neutral-800">
        <div className="rounded-xl border border-white/10 bg-black/50 px-5 py-3 text-center backdrop-blur-md">
          <p className="text-xs font-semibold uppercase tracking-widest text-sky-300">Warp Tunnel · {mode}</p>
          <p className="mt-1 text-xs text-neutral-300">Steer the vanishing point with your cursor</p>
        </div>
      </WarpTunnel>
    </div>
  )
}
