"use client"
import * as React from "react"
import {TextCursorTrail} from "@/components/spectrumui/text-cursor-trail"
export default function Demo(){const [mode,setMode]=React.useState<"stamp"|"ribbon">("stamp");return <div className="w-full space-y-3"><button className="rounded border px-3 py-1 text-xs" onClick={()=>setMode(x=>x==="stamp"?"ribbon":"stamp")}>Change trail style</button><TextCursorTrail mode={mode} stamp={mode==="stamp"?"✦":"hello"} className="grid h-64 place-items-center rounded-xl border bg-zinc-50 p-8 text-center text-xl dark:bg-zinc-950">Move your pointer here to leave a text trail.</TextCursorTrail></div>}
