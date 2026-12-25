"use client"
import * as React from "react"
const RAMP = ["#ecfdf5", "#a7f3d0", "#34d399", "#059669", "#065f46"]
export function ColorRampStrip() {
  const [picked, setPicked] = React.useState(RAMP[3])
  return (
    <div className="w-full max-w-xs space-y-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-xs">
      <div className="flex h-8 overflow-hidden rounded-xl">
        {RAMP.map((hex) => <button key={hex} type="button" aria-label={hex} onClick={() => setPicked(hex)} style={{ backgroundColor: hex }} className="flex-1" />)}
      </div>
      <div className="text-center font-mono text-[11px] text-zinc-500">Selected: {picked}</div>
    </div>
  )
}
