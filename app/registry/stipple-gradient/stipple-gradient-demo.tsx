"use client"

import { StippleGradient, type StippleGradientHandle } from "@/components/spectrumui/stipple-gradient"
import { useRef, useState } from "react"

export default function StippleGradientDemo() {
  const effect=useRef<StippleGradientHandle>(null)
  const [warp,setWarp]=useState(1)
  const [pixelSize,setPixelSize]=useState(1)
  const [paused,setPaused]=useState(false)
  return <div className="w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0a] text-white">
    <StippleGradient ref={effect} height={340} warp={warp} pixelSize={pixelSize} paused={paused} colors={["#8d71ff","#ff6b4a"]} layers={8} aria-label="Animated dithered gradient field">
      <div className="text-center"><p className="text-xs uppercase tracking-[.24em] text-white/50">Stipple Gradient</p><h2 className="mt-3 text-3xl font-medium">Printed in light</h2><p className="mt-2 text-sm text-white/60">Move to stir the folds. Click to send a color tide.</p></div>
    </StippleGradient>
    <div className="flex flex-wrap items-center gap-3 border-t border-white/10 p-3 text-xs text-white/75">
      <button type="button" onClick={()=>setPaused(value=>!value)} aria-pressed={paused} className="rounded-lg border border-white/15 px-3 py-2 hover:bg-white/10">{paused?"Resume":"Pause"}</button>
      <button type="button" onClick={()=>effect.current?.replay()} className="rounded-lg border border-white/15 px-3 py-2 hover:bg-white/10">Replay</button>
      <label className="flex items-center gap-2">Warp <input aria-label="Gradient warp" type="range" min="0" max="2" step=".05" value={warp} onChange={event=>setWarp(Number(event.target.value))} className="w-20 accent-violet-400" /></label>
      <label className="ml-auto flex items-center gap-2">Pixel size <input aria-label="Stipple pixel size" type="range" min=".7" max="3" step=".1" value={pixelSize} onChange={event=>setPixelSize(Number(event.target.value))} className="w-20 accent-violet-400" /></label>
    </div>
  </div>
}
