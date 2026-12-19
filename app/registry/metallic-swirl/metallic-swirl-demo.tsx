"use client"

import { MetallicSwirl, type MetallicSwirlHandle } from "@/components/spectrumui/metallic-swirl"
import { useRef, useState } from "react"

export default function MetallicSwirlDemo() {
  const effect=useRef<MetallicSwirlHandle>(null)
  const [mode,setMode]=useState<"metal"|"blend">("metal")
  const [paused,setPaused]=useState(false)
  const [zoom,setZoom]=useState(5.5)
  const [cursorInteraction,setCursorInteraction]=useState(true)
  return <div className="w-full overflow-hidden rounded-2xl border border-white/10 bg-[#08090c] text-white">
    <MetallicSwirl ref={effect} mode={mode} colors={["#9a36c7","#ff679e"]} height={330} zoom={zoom} iterations={10} colorRange={.58} brightness={1.2} cursorInteraction={cursorInteraction} cursorIntensity={1.2} paused={paused} sheen={.5} contrast={1.15} saturation={1.2} interactive>
      <div className="px-5 text-center drop-shadow-lg"><p className="text-[10px] uppercase tracking-[.25em] text-white/65">{mode==="metal"?"Forged in motion":"Liquid color"}</p><h2 className="mt-2 text-3xl font-semibold">{mode==="metal"?"Liquid light, shaped.":"Where colors come together."}</h2><p className="mt-2 text-sm text-white/60">{mode==="metal"?"A field of shifting metal.":"Click the field to release a color drop."}</p></div>
    </MetallicSwirl>
    <div className="flex flex-wrap items-center gap-3 border-t border-white/10 p-3 text-xs text-white/80 sm:px-4">
      <button type="button" onClick={()=>setMode(value=>value==="metal"?"blend":"metal")} aria-pressed={mode==="blend"} className="rounded-lg border border-white/15 px-3 py-2 hover:bg-white/10">Mode: {mode==="metal"?"Metal":"Swirl blend"}</button>
      <button type="button" onClick={()=>effect.current?.drop()} className="rounded-lg border border-white/15 px-3 py-2 hover:bg-white/10">Drop ink</button>
      <button type="button" onClick={()=>effect.current?.replay()} className="rounded-lg border border-white/15 px-3 py-2 hover:bg-white/10">Replay</button>
      <label className="flex items-center gap-2">Zoom <input aria-label="Swirl zoom" type="range" min="2" max="10" step=".5" value={zoom} onChange={event=>setZoom(Number(event.target.value))} /></label>
      <button type="button" onClick={()=>setCursorInteraction(value=>!value)} aria-pressed={cursorInteraction} className="rounded-lg border border-white/15 px-3 py-2 hover:bg-white/10">Cursor {cursorInteraction?"on":"off"}</button>
      <button type="button" onClick={()=>setPaused(value=>!value)} aria-pressed={paused} className="ml-auto rounded-lg border border-white/15 px-3 py-2 hover:bg-white/10">{paused?"Resume":"Pause"}</button>
    </div>
  </div>
}
