"use client"
import {useState} from "react"

export default function Demo(_props: {variant?:string} = {}) {
  const [level,setLevel] = useState("All")
  const [filter,setFilter] = useState("")
  const [reverse,setReverse] = useState(true)
  
  const logs=["INFO  Connected to queue","WARN  Cold start","ERROR Upload timed out","INFO  Retry queued","INFO  Upload completed"].map((line,i)=>({line,time:"12:04:0"+i}))
  const visible=logs.filter(x=>(level==="All"||x.line.startsWith(level))&&x.line.toLowerCase().includes(filter.toLowerCase()))
  return <section className="w-full max-w-3xl mx-auto rounded-2xl border border-zinc-500/25 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 text-sm p-5 sm:p-7 space-y-5 shadow-sm [overflow-wrap:anywhere] [&_label]:block [&_label]:font-medium [&_input:not([type=checkbox])]:w-full [&_textarea]:w-full [&_select]:w-full [&_input]:accent-sky-500 [&_input]:rounded-lg [&_select]:rounded-lg [&_textarea]:rounded-lg [&_input]:border [&_select]:border [&_textarea]:border [&_input]:border-zinc-500/30 [&_textarea]:border-zinc-500/30 [&_select]:border-zinc-500/30 [&_input]:p-2 [&_select]:p-2 [&_textarea]:p-3 [&_textarea]:font-mono [&_input]:mt-2 [&_select]:mt-2 [&_textarea]:mt-2 [&_option]:text-black [&_option]:bg-white [&_button]:rounded-lg [&_button]:py-2 [&_button]:px-3 [&_button]:bg-zinc-100 dark:[&_button]:bg-zinc-800 [&_button:hover]:underline [&_button[aria-pressed=true]]:bg-sky-600 [&_button[aria-pressed=true]]:text-white [&_small]:text-zinc-500 dark:[&_small]:text-zinc-400 [&_pre]:whitespace-pre-wrap [&_pre]:text-xs [&_pre]:leading-6">
    <header className="flex items-center gap-3"><span className="h-5 w-1 rounded-full bg-sky-500"/><h2 className="text-xl font-semibold tracking-tight">Log Tail Viewer</h2></header>
    <div className="grid gap-4 sm:grid-cols-2"><label>Find text<input type="search" value={filter} onChange={e=>setFilter(e.target.value)} /></label><label>Severity<select value={level} onChange={e=>setLevel(e.target.value)}><option>All</option><option>INFO</option><option>WARN</option><option>ERROR</option></select></label></div><div className="rounded-xl bg-zinc-950 text-zinc-200 p-4 font-mono text-xs leading-8">{(reverse?visible.reverse():visible).map(x=><div key={x.time}><span className="text-sky-400">{x.time}</span> {x.line}</div>)}{!visible.length&&"No events"}</div><div className="flex flex-wrap gap-3 items-center justify-between"><label><input type="checkbox" checked={reverse} onChange={e=>setReverse(e.target.checked)} /> Newest first</label><small>{visible.length} events</small></div>
  </section>
}
