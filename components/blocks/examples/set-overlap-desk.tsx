"use client"
import {useState} from "react"

export default function Demo(_props: {variant?:string} = {}) {
  const [a,setA] = useState("A2 B6 K9 D7")
  const [b,setB] = useState("C8 B6 D7 U3")
  const [mode,setMode] = useState("Both")
  const parse=(s:string)=>new Set(s.split(/[ ,]+/).filter(Boolean))
  const left=parse(a),right=parse(b)
  const union=Array.from(new Set([...left,...right]))
  const selected=union.filter(id=>mode==="Both"?left.has(id)&&right.has(id):mode==="Only A"?!right.has(id):!left.has(id))
  return <section className="w-full max-w-3xl mx-auto rounded-2xl border border-zinc-500/25 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 text-sm p-5 sm:p-7 space-y-5 shadow-sm [overflow-wrap:anywhere] [&_label]:block [&_label]:font-medium [&_input:not([type=checkbox])]:w-full [&_textarea]:w-full [&_select]:w-full [&_input]:accent-emerald-500 [&_input]:rounded-lg [&_select]:rounded-lg [&_textarea]:rounded-lg [&_input]:border [&_select]:border [&_textarea]:border [&_input]:border-zinc-500/30 [&_textarea]:border-zinc-500/30 [&_select]:border-zinc-500/30 [&_input]:p-2 [&_select]:p-2 [&_textarea]:p-3 [&_textarea]:font-mono [&_input]:mt-2 [&_select]:mt-2 [&_textarea]:mt-2 [&_option]:text-black [&_option]:bg-white [&_button]:rounded-lg [&_button]:py-2 [&_button]:px-3 [&_button]:bg-zinc-100 dark:[&_button]:bg-zinc-800 [&_button:hover]:underline [&_button[aria-pressed=true]]:bg-emerald-600 [&_button[aria-pressed=true]]:text-white [&_small]:text-zinc-500 dark:[&_small]:text-zinc-400 [&_pre]:whitespace-pre-wrap [&_pre]:text-xs [&_pre]:leading-6">
    <header className="flex items-center gap-3"><span className="h-5 w-1 rounded-full bg-emerald-500"/><h2 className="text-xl font-semibold tracking-tight">Audience Overlap</h2></header>
    <div className="grid gap-4 sm:grid-cols-2"><label>Segment A<input type="text" value={a} onChange={e=>setA(e.target.value)} /></label><label>Segment B<input type="text" value={b} onChange={e=>setB(e.target.value)} /></label></div><div className="flex justify-center items-center"><span className="rounded-full bg-emerald-400/25 p-10">A · {left.size}</span><span className="rounded-full bg-sky-400/25 p-10 -ml-7">B · {right.size}</span></div><div className="flex flex-wrap gap-3 items-center justify-between">{["Only A","Both","Only B"].map(k=><button key={k} aria-pressed={mode===k} onClick={()=>setMode(k)}>{k}</button>)}</div><div className="min-w-0 rounded-xl border border-zinc-500/25 bg-zinc-500/5 p-4 space-y-3"><b>{selected.length} members</b><pre>{selected.join(" · ")||"Empty segment"}</pre></div>
  </section>
}
