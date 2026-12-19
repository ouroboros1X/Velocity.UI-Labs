"use client"
import * as React from "react"
import { FlowRibbons } from "@/components/spectrumui/flow-ribbons"
export default function FlowRibbonsDemo() {
 const [mode,setMode]=React.useState<"ribbons"|"metaballs"|"cubes"|"splash">("ribbons")
 return <div className="w-full space-y-3">
  <div className="flex gap-2">{(["ribbons","metaballs","cubes","splash"] as const).map(x=><button key={x} type="button" onClick={()=>setMode(x)} aria-pressed={mode===x} className="rounded border px-3 py-1 text-xs capitalize">{x}</button>)}</div>
  <FlowRibbons mode={mode} className="grid h-64 place-items-center border bg-zinc-950 text-white">
   <span className="pointer-events-none z-10 text-sm">Move your pointer through the field</span>
  </FlowRibbons>
 </div>
}
