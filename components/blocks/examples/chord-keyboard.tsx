"use client"
import {useState} from "react"

export default function Demo(_props: {variant?:string} = {}) {
  const [root,setRoot] = useState("C")
  const [quality,setQuality] = useState("Major")
  const keys="C C# D D# E F F# G G# A A# B".split(" ")
  const notes=[0,quality==="Major"?4:3,7].map(n=>n+keys.indexOf(root))
  return <section className="w-full max-w-3xl mx-auto rounded-2xl border border-zinc-500/25 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 text-sm p-5 sm:p-7 space-y-5 shadow-sm [overflow-wrap:anywhere] [&_label]:block [&_label]:font-medium [&_input:not([type=checkbox])]:w-full [&_textarea]:w-full [&_select]:w-full [&_input]:accent-amber-500 [&_input]:rounded-lg [&_select]:rounded-lg [&_textarea]:rounded-lg [&_input]:border [&_select]:border [&_textarea]:border [&_input]:border-zinc-500/30 [&_textarea]:border-zinc-500/30 [&_select]:border-zinc-500/30 [&_input]:p-2 [&_select]:p-2 [&_textarea]:p-3 [&_textarea]:font-mono [&_input]:mt-2 [&_select]:mt-2 [&_textarea]:mt-2 [&_option]:text-black [&_option]:bg-white [&_button]:rounded-lg [&_button]:py-2 [&_button]:px-3 [&_button]:bg-zinc-100 dark:[&_button]:bg-zinc-800 [&_button:hover]:underline [&_button[aria-pressed=true]]:bg-amber-600 [&_button[aria-pressed=true]]:text-white [&_small]:text-zinc-500 dark:[&_small]:text-zinc-400 [&_pre]:whitespace-pre-wrap [&_pre]:text-xs [&_pre]:leading-6">
    <header className="flex items-center gap-3"><span className="h-5 w-1 rounded-full bg-amber-500"/><h2 className="text-xl font-semibold tracking-tight">Chord Keyboard</h2></header>
    <div className="grid gap-4 sm:grid-cols-2"><label>Root<select value={root} onChange={e=>setRoot(e.target.value)}>{keys.map(k=><option key={k}>{k}</option>)}</select></label><label>Quality<select value={quality} onChange={e=>setQuality(e.target.value)}><option>Major</option><option>Minor</option></select></label></div><div className="flex h-36 bg-zinc-300 gap-px">{[...keys,...keys].map((k,i)=><div key={i} className={"flex-1 rounded-b "+(k.includes("#")?"h-24 bg-black":"bg-white")} style={{background:notes.includes(i)?"#f59e0b":undefined}}/>)}</div><strong className="block text-3xl tracking-tight font-semibold tabular-nums">{notes.map(i=>keys[i%12]).join(" · ")}</strong>
  </section>
}
