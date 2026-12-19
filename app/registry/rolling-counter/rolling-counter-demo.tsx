"use client"
import * as React from "react"
import {RollingCounter} from "@/components/spectrumui/rolling-counter"
export default function RollingCounterDemo(){const [value,setValue]=React.useState(1284);return <div className="grid justify-items-center gap-4"><div className="text-5xl font-semibold"><RollingCounter value={value}/></div><div className="flex gap-2"><button className="rounded border px-3 py-1" onClick={()=>setValue(v=>v+137)}>Add 137</button><button className="rounded border px-3 py-1" onClick={()=>setValue(v=>Math.max(0,v-89))}>Subtract 89</button></div><div className="text-xl"><RollingCounter value={value/100} format="currency"/></div></div>}
