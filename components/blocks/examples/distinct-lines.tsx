"use client"
import {useState} from "react"

export default function Demo(_props: {variant?:string} = {}) {
  const [lines,setLines] = useState("Aria\nBo\naria\nKai\nBo")
  const [fold,setFold] = useState(true)
  const [trim,setTrim] = useState(true)
  const counts=new Map<string,number>()
  lines.split("\n").forEach(line=>{const value=trim?line.trim():line;const k=fold?value.toLowerCase():value;if(k)counts.set(k,(counts.get(k)||0)+1)})
  return <section className="w-full max-w-3xl mx-auto rounded-2xl border border-zinc-500/25 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 text-sm p-5 sm:p-7 space-y-5 shadow-sm [overflow-wrap:anywhere] [&_label]:block [&_label]:font-medium [&_input:not([type=checkbox])]:w-full [&_textarea]:w-full [&_select]:w-full [&_input]:accent-emerald-500 [&_input]:rounded-lg [&_select]:rounded-lg [&_textarea]:rounded-lg [&_input]:border [&_select]:border [&_textarea]:border [&_input]:border-zinc-500/30 [&_textarea]:border-zinc-500/30 [&_select]:border-zinc-500/30 [&_input]:p-2 [&_select]:p-2 [&_textarea]:p-3 [&_textarea]:font-mono [&_input]:mt-2 [&_select]:mt-2 [&_textarea]:mt-2 [&_option]:text-black [&_option]:bg-white [&_button]:rounded-lg [&_button]:py-2 [&_button]:px-3 [&_button]:bg-zinc-100 dark:[&_button]:bg-zinc-800 [&_button:hover]:underline [&_button[aria-pressed=true]]:bg-emerald-600 [&_button[aria-pressed=true]]:text-white [&_small]:text-zinc-500 dark:[&_small]:text-zinc-400 [&_pre]:whitespace-pre-wrap [&_pre]:text-xs [&_pre]:leading-6">
    <header className="flex items-center gap-3"><span className="h-5 w-1 rounded-full bg-emerald-500"/><h2 className="text-xl font-semibold tracking-tight">Record Deduplication Desk</h2></header>
    <div className="grid gap-4 sm:grid-cols-2"><div className="min-w-0 rounded-xl border border-zinc-500/25 bg-zinc-500/5 p-4 space-y-3"><label>One value per row<textarea rows={6} spellCheck={false} value={lines} onChange={e=>setLines(e.target.value)} /></label><label><input type="checkbox" checked={trim} onChange={e=>setTrim(e.target.checked)} /> Trim spaces</label><label><input type="checkbox" checked={fold} onChange={e=>setFold(e.target.checked)} /> Ignore case</label></div><div className="min-w-0 rounded-xl border border-zinc-500/25 bg-zinc-500/5 p-4 space-y-3"><strong className="block text-3xl tracking-tight font-semibold tabular-nums">{counts.size} distinct</strong>{Array.from(counts).map(([k,count])=><div className="flex justify-between" key={k}><span>{k}</span><b>× {count}</b></div>)}</div></div><button onClick={()=>setLines(Array.from(counts.keys()).join("\n"))}>Replace with clean list</button>
  </section>
}
