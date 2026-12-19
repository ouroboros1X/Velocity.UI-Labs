"use client"

import * as React from "react"
import { FoldText } from "@/components/spectrumui/fold-text"

export default function FoldTextDemo() {
  const [replay, setReplay] = React.useState(0)
  const [duration, setDuration] = React.useState(720)
  return (
    <div className="w-full space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={() => setReplay(value => value + 1)} className="rounded-md border border-border px-3 py-1.5 text-sm hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500">Replay reveal</button>
        <label className="flex items-center gap-2 text-sm text-muted-foreground">Speed
          <select aria-label="Reveal speed" value={duration} onChange={event => setDuration(Number(event.target.value))} className="rounded-md border border-border bg-background px-2 py-1.5 text-foreground">
            <option value={420}>Quick</option><option value={720}>Balanced</option><option value={1100}>Slow</option>
          </select>
        </label>
      </div>
      <div className="min-h-48 overflow-hidden rounded-xl border border-border bg-muted/30 p-6 sm:p-9">
        <FoldText key={replay} replayKey={replay} duration={duration} stagger={120} text={"Interfaces should feel\nclear, deliberate, and alive."} className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl" />
      </div>
    </div>
  )
}
