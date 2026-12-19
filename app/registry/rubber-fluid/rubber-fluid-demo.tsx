"use client"

import { RubberFluid, type RubberFluidHandle } from "@/components/spectrumui/rubber-fluid"
import { useRef, useState } from "react"

export default function RubberFluidDemo() {
  const ref = useRef<RubberFluidHandle>(null)
  const [paused, setPaused] = useState(false)
  const [depth, setDepth] = useState(1)
  const [material, setMaterial] = useState<"rubber" | "satin">("rubber")
  return <div className="w-full overflow-hidden rounded-2xl border border-white/10 bg-[#090710]">
    <RubberFluid ref={ref} height={320} material={material} paused={paused} foldDepth={depth} angle={material === "satin" ? -20 : 0} detail={material === "satin" ? 1 : .5} colors={material === "satin" ? ["#2a2a30", "#a1a1b5"] : ["#8b5cf6", "#ff69cf"]}>
      <div className="px-6 text-center text-white"><p className="text-xs uppercase tracking-[.24em] text-white/55">A soft surface</p><h2 className="mt-3 text-3xl font-semibold">Motion leaves a mark.</h2><p className="mt-2 text-sm text-white/60">Move to tighten the folds, then click or tap to send a wave.</p></div>
    </RubberFluid>
    <div className="flex flex-wrap items-center gap-3 border-t border-white/10 p-3 text-xs text-white/80 sm:px-4">
      <button type="button" onClick={() => setMaterial(value => value === "rubber" ? "satin" : "rubber")} aria-pressed={material === "satin"} className="rounded-lg border border-white/15 px-3 py-2 hover:bg-white/10">Material: {material}</button>
      <button type="button" onClick={() => ref.current?.replay()} className="rounded-lg border border-white/15 px-3 py-2 hover:bg-white/10">Replay intro</button>
      <button type="button" onClick={() => setPaused(value => !value)} aria-pressed={paused} className="rounded-lg border border-white/15 px-3 py-2 hover:bg-white/10">{paused ? "Resume" : "Pause"}</button>
      <label className="ml-auto flex items-center gap-2">Fold depth <input aria-label="Fold depth" type="range" min="0" max="2" step=".1" value={depth} onChange={event => setDepth(Number(event.target.value))} /></label>
    </div>
  </div>
}
