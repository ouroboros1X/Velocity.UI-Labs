"use client"
import {useState} from "react"

export default function Demo(_props: {variant?:string} = {}) {
  const [a,setA] = useState(10)
  const [b,setB] = useState(50)
  const [c,setC] = useState(20)
  const [d,setD] = useState(70)
  const shape=[a,b,c,d].map(n=>n+"px").join(" ")
  return <section className="w-full max-w-3xl mx-auto rounded-2xl border border-zinc-500/25 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 text-sm p-5 sm:p-7 space-y-5 shadow-sm [overflow-wrap:anywhere] [&_label]:block [&_label]:font-medium [&_input:not([type=checkbox])]:w-full [&_textarea]:w-full [&_select]:w-full [&_input]:accent-violet-500 [&_input]:rounded-lg [&_select]:rounded-lg [&_textarea]:rounded-lg [&_input]:border [&_select]:border [&_textarea]:border [&_input]:border-zinc-500/30 [&_textarea]:border-zinc-500/30 [&_select]:border-zinc-500/30 [&_input]:p-2 [&_select]:p-2 [&_textarea]:p-3 [&_textarea]:font-mono [&_input]:mt-2 [&_select]:mt-2 [&_textarea]:mt-2 [&_option]:text-black [&_option]:bg-white [&_button]:rounded-lg [&_button]:py-2 [&_button]:px-3 [&_button]:bg-zinc-100 dark:[&_button]:bg-zinc-800 [&_button:hover]:underline [&_button[aria-pressed=true]]:bg-violet-600 [&_button[aria-pressed=true]]:text-white [&_small]:text-zinc-500 dark:[&_small]:text-zinc-400 [&_pre]:whitespace-pre-wrap [&_pre]:text-xs [&_pre]:leading-6">
    <header className="flex items-center gap-3"><span className="h-5 w-1 rounded-full bg-violet-500"/><h2 className="text-xl font-semibold tracking-tight">Corner Radius Editor</h2></header>
    <div className="grid gap-4 sm:grid-cols-2"><label>Top left · {a}<input type="range" min="0" max="90" value={a} onChange={e=>setA(Number(e.target.value))} /></label><label>Top right · {b}<input type="range" min="0" max="90" value={b} onChange={e=>setB(Number(e.target.value))} /></label></div><div className="mx-auto bg-violet-500 w-48 h-48 grid place-items-center text-white" style={{borderRadius:shape}}>Shape</div><div className="grid gap-4 sm:grid-cols-2"><label>Bottom left · {d}<input type="range" min="0" max="90" value={d} onChange={e=>setD(Number(e.target.value))} /></label><label>Bottom right · {c}<input type="range" min="0" max="90" value={c} onChange={e=>setC(Number(e.target.value))} /></label></div><pre>border-radius: {shape}</pre>
  </section>
}
