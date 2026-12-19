"use client"
import {useState} from "react"

export default function Demo(_props: {variant?:string} = {}) {
  const [dash,setDash] = useState(12)
  const [gap,setGap] = useState(8)
  const [offset,setOffset] = useState(0)
  const [cap,setCap] = useState("round")

  return <section className="w-full max-w-3xl mx-auto rounded-2xl border border-zinc-500/25 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 text-sm p-5 sm:p-7 space-y-5 shadow-sm [overflow-wrap:anywhere] [&_label]:block [&_label]:font-medium [&_input:not([type=checkbox])]:w-full [&_textarea]:w-full [&_select]:w-full [&_input]:accent-violet-500 [&_input]:rounded-lg [&_select]:rounded-lg [&_textarea]:rounded-lg [&_input]:border [&_select]:border [&_textarea]:border [&_input]:border-zinc-500/30 [&_textarea]:border-zinc-500/30 [&_select]:border-zinc-500/30 [&_input]:p-2 [&_select]:p-2 [&_textarea]:p-3 [&_textarea]:font-mono [&_input]:mt-2 [&_select]:mt-2 [&_textarea]:mt-2 [&_option]:text-black [&_option]:bg-white [&_button]:rounded-lg [&_button]:py-2 [&_button]:px-3 [&_button]:bg-zinc-100 dark:[&_button]:bg-zinc-800 [&_button:hover]:underline [&_button[aria-pressed=true]]:bg-violet-600 [&_button[aria-pressed=true]]:text-white [&_small]:text-zinc-500 dark:[&_small]:text-zinc-400 [&_pre]:whitespace-pre-wrap [&_pre]:text-xs [&_pre]:leading-6">
    <header className="flex items-center gap-3"><span className="h-5 w-1 rounded-full bg-violet-500"/><h2 className="text-xl font-semibold tracking-tight">Stroke Dash Editor</h2></header>
    <svg viewBox="0 0 320 120" className="w-full"><path d="M10 18 H310 M10 90 Q75 0 160 76 T310 70" stroke="currentColor" fill="none" strokeWidth="5" strokeDasharray={dash+" "+gap} strokeDashoffset={offset} strokeLinecap={cap==="round"?"round":"butt"}/></svg><div className="grid gap-4 sm:grid-cols-2"><label>Dash · {dash}<input type="range" min="1" max="48" value={dash} onChange={e=>setDash(Number(e.target.value))} /></label><label>Space · {gap}<input type="range" min="1" max="48" value={gap} onChange={e=>setGap(Number(e.target.value))} /></label><label>Offset · {offset}<input type="range" min="-50" max="50" value={offset} onChange={e=>setOffset(Number(e.target.value))} /></label><label>Line cap<select value={cap} onChange={e=>setCap(e.target.value)}><option>round</option><option>butt</option></select></label></div>
  </section>
}
