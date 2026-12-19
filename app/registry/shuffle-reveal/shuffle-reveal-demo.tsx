"use client"
import * as React from "react"
import {ShuffleReveal} from "@/components/spectrumui/shuffle-reveal"
export default function Demo(){const [n,setN]=React.useState(0);return <div className="grid justify-items-center gap-4"><ShuffleReveal text="VELOCITY UI" trigger={n} className="text-3xl font-bold"/><button className="rounded border px-3 py-1" onClick={()=>setN(x=>x+1)}>Shuffle again</button></div>}
