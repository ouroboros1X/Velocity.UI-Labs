"use client"
import * as React from "react"
import {GradientTextMotion} from "@/components/spectrumui/gradient-text-motion"
export default function Demo(){const [mode,setMode]=React.useState<"sweep"|"mesh"|"conic">("sweep");return <div className="grid justify-items-center gap-5"><div className="flex gap-2">{(["sweep","mesh","conic"] as const).map(x=><button key={x} onClick={()=>setMode(x)} className="rounded border px-3 py-1 text-xs">{x}</button>)}</div><GradientTextMotion text="Color in motion" mode={mode} className="text-4xl font-bold"/></div>}
