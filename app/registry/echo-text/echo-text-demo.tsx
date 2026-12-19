"use client"
import * as React from "react"
import { EchoText } from "@/components/spectrumui/echo-text"
export default function EchoTextDemo() {
  const [replay, setReplay] = React.useState(0)
  const [echoes, setEchoes] = React.useState(5)
  return <div className="w-full space-y-6">
    <div className="flex items-center gap-3">
      <button type="button" onClick={() => setReplay(x => x + 1)} className="rounded-md border border-border px-3 py-1.5 text-sm hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500">Replay</button>
      <label className="flex items-center gap-2 text-sm text-muted-foreground">Echo layers
        <input aria-label="Echo layers" type="range" min="2" max="8" value={echoes} onChange={e => setEchoes(Number(e.target.value))} /> <span>{echoes}</span>
      </label>
    </div>
    <div className="grid min-h-48 place-items-center overflow-hidden rounded-xl border border-border bg-muted/30 p-8 text-center">
      <EchoText key={replay} replayKey={replay} echoes={echoes} text="The future is taking shape" className="text-4xl font-semibold tracking-tight sm:text-5xl" />
    </div>
  </div>
}
