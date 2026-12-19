"use client"
import {useState} from "react"

export default function Demo(_props: {variant?:string} = {}) {
  const [count,setCount] = useState(5)
  const [mode,setMode] = useState("Exponential")
  const [base,setBase] = useState(2)
  const times=Array.from({length:count},(_,i)=>Math.min(60,base*(mode==="Linear"?i+1:2**i)))
  return <section className="w-full max-w-3xl mx-auto rounded-2xl border border-zinc-500/25 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 text-sm p-5 sm:p-7 space-y-5 shadow-sm [overflow-wrap:anywhere] [&_label]:block [&_label]:font-medium [&_input:not([type=checkbox])]:w-full [&_textarea]:w-full [&_select]:w-full [&_input]:accent-sky-500 [&_input]:rounded-lg [&_select]:rounded-lg [&_textarea]:rounded-lg [&_input]:border [&_select]:border [&_textarea]:border [&_input]:border-zinc-500/30 [&_textarea]:border-zinc-500/30 [&_select]:border-zinc-500/30 [&_input]:p-2 [&_select]:p-2 [&_textarea]:p-3 [&_textarea]:font-mono [&_input]:mt-2 [&_select]:mt-2 [&_textarea]:mt-2 [&_option]:text-black [&_option]:bg-white [&_button]:rounded-lg [&_button]:py-2 [&_button]:px-3 [&_button]:bg-zinc-100 dark:[&_button]:bg-zinc-800 [&_button:hover]:underline [&_button[aria-pressed=true]]:bg-sky-600 [&_button[aria-pressed=true]]:text-white [&_small]:text-zinc-500 dark:[&_small]:text-zinc-400 [&_pre]:whitespace-pre-wrap [&_pre]:text-xs [&_pre]:leading-6">
    <header className="flex items-center gap-3"><span className="h-5 w-1 rounded-full bg-sky-500"/><h2 className="text-xl font-semibold tracking-tight">Retry Schedule Simulator</h2></header>
    <div className="grid gap-4 sm:grid-cols-2"><div className="min-w-0 rounded-xl border border-zinc-500/25 bg-zinc-500/5 p-4 space-y-3"><label>Strategy<select value={mode} onChange={e=>setMode(e.target.value)}><option>Exponential</option><option>Linear</option></select></label><label>Attempts · {count}<input type="range" min="1" max="9" value={count} onChange={e=>setCount(Number(e.target.value))} /></label><label>Base seconds · {base}<input type="range" min="1" max="10" value={base} onChange={e=>setBase(Number(e.target.value))} /></label><small>Total delay</small><strong className="block text-3xl tracking-tight font-semibold tabular-nums">{times.reduce((s,t)=>s+t,0)} s</strong></div><div className="min-w-0 rounded-xl border border-zinc-500/25 bg-zinc-500/5 p-4 space-y-3">{times.map((t,i)=><div className="flex items-center gap-2" key={i}><span>#{i+1}</span><div className="flex-1"><div className="h-4 rounded bg-sky-500" style={{width:t/60*100+"%"}}/></div>{t}s</div>)}</div></div>
  </section>
}
