"use client"
import * as React from "react"
import { NoiseOverlay } from "@/components/spectrumui/noise-overlay"
export default function NoiseOverlayDemo() {
  const [texture, setTexture] = React.useState<"film" | "paper" | "static">("film")
  const [animated, setAnimated] = React.useState(false)
  return <div className="w-full max-w-md space-y-3">
    <div className="relative grid h-52 place-items-center overflow-hidden rounded-xl bg-orange-200 p-8 text-orange-950">
      <span className="text-4xl font-semibold">Analog edition</span>
      <NoiseOverlay texture={texture} opacity={0.65} animated={animated} />
    </div>
    <div className="flex flex-wrap gap-3 text-sm">
      <label>Texture <select value={texture} onChange={e => setTexture(e.target.value as typeof texture)} className="rounded border bg-transparent p-1">
        <option value="film">Film</option><option value="paper">Paper</option><option value="static">Static</option>
      </select></label>
      <label className="flex items-center gap-2"><input type="checkbox" checked={animated} onChange={e => setAnimated(e.target.checked)} />Animate grain</label>
    </div>
  </div>
}
