"use client"

import { SpectralClouds } from "@/components/spectrumui/spectral-clouds"
import { useState } from "react"

export default function SpectralCloudsDemo() {
  const [speed,setSpeed]=useState(1)
  const [swirl,setSwirl]=useState(.6)
  const [spectrum,setSpectrum]=useState(.85)
  const [paused,setPaused]=useState(false)
  return <div className="w-full overflow-hidden rounded-2xl border border-white/10 bg-[#08070d] text-white">
    <SpectralClouds height={360} speed={speed} swirl={swirl} spectrum={spectrum} paused={paused} color="#7c3aed" highlightColor="#e879f9" aria-label="Volumetric spectral cloud field">
      <div className="max-w-sm px-6 text-center"><p className="text-xs uppercase tracking-[.24em] text-white/50">Spectral Clouds</p><h2 className="mt-3 text-3xl font-medium">Color in the clouds</h2><p className="mt-2 text-sm text-white/60">Move your pointer to gently steer the light.</p></div>
    </SpectralClouds>
    <div className="flex flex-wrap items-center gap-3 border-t border-white/10 p-3 text-xs text-white/75">
      <button type="button" onClick={()=>setPaused(value=>!value)} aria-pressed={paused} className="rounded-lg border border-white/15 px-3 py-2 hover:bg-white/10">{paused?"Resume":"Pause"}</button>
      <label className="flex items-center gap-2">Swirl <input aria-label="Cloud swirl" type="range" min="0" max="1.5" step=".05" value={swirl} onChange={event=>setSwirl(Number(event.target.value))} className="w-20 accent-fuchsia-400" /></label>
      <label className="flex items-center gap-2">Spectrum <input aria-label="Color spectrum" type="range" min="0" max="1" step=".05" value={spectrum} onChange={event=>setSpectrum(Number(event.target.value))} className="w-20 accent-fuchsia-400" /></label>
      <label className="ml-auto flex items-center gap-2">Speed <input aria-label="Cloud speed" type="range" min="0" max="2" step=".05" value={speed} onChange={event=>setSpeed(Number(event.target.value))} className="w-20 accent-fuchsia-400" /></label>
    </div>
  </div>
}
