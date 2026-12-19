"use client"
import * as React from "react"
import { CloudField } from "@/components/spectrumui/cloud-atlas"

export default function CloudAtlasDemo() {
  const [paused,setPaused]=React.useState(false)
  const [anchor,setAnchor]=React.useState<"top"|"bottom">("bottom")
  const [density,setDensity]=React.useState(.55)
  const [seed,setSeed]=React.useState(7)
  const [night,setNight]=React.useState(false)
  return <div className="w-full space-y-3">
    <CloudField colors={night?["#b8d5f9","#394b71"]:["#ffffff","#92b4d0"]} backgroundColor={night?"#111c31":"#9cd4ed"} anchor={anchor} density={density} seed={seed} paused={paused} wind={.3} style={{height:340,borderRadius:12}}>
      <p className={"px-6 text-center text-xl font-medium "+(night?"text-white":"text-slate-900")}>Move your pointer to stir the clouds.</p>
    </CloudField>
    <div className="flex flex-wrap items-center gap-3 text-sm">
      <button type="button" className="rounded border px-3 py-2" onClick={()=>setPaused(v=>!v)}>{paused?"Resume":"Pause"}</button>
      <button type="button" className="rounded border px-3 py-2" onClick={()=>setSeed(v=>v+1)}>New formation</button>
      <button type="button" className="rounded border px-3 py-2" onClick={()=>setNight(v=>!v)}>{night?"Day sky":"Night sky"}</button>
      <label>Anchor <select value={anchor} onChange={e=>setAnchor(e.target.value as "top"|"bottom")} className="rounded border bg-transparent p-2"><option value="bottom">Bottom</option><option value="top">Top</option></select></label>
      <label className="flex items-center gap-2">Density <input aria-label="Cloud density" type="range" min="0" max="1" step="0.05" value={density} onChange={e=>setDensity(Number(e.target.value))}/></label>
    </div>
  </div>
}
