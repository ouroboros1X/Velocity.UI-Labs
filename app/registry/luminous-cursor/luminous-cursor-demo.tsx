"use client"
import * as React from "react"
import {LuminousCursor,LuminousCursorMode} from "@/components/spectrumui/luminous-cursor"
export default function Demo(){const [mode,setMode]=React.useState<LuminousCursorMode>("neon");return <div className="w-full space-y-3"><div className="flex gap-2">{(["neon","electric","crystal","glow","strands"] as const).map(x=><button key={x} onClick={()=>setMode(x)} className="rounded border px-3 py-1 text-xs">{x}</button>)}</div><LuminousCursor mode={mode} className="grid h-64 place-items-center border bg-neutral-950 text-3xl font-bold text-white"><span>VELOCITY</span></LuminousCursor></div>}
