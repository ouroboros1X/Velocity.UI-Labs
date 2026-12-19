"use client"
import {useState} from "react"

export default function Demo(_props: {variant?:string} = {}) {
  const [ttl,setTtl] = useState(60)
  const [stale,setStale] = useState(30)
  const [age,setAge] = useState(75)
  const state=age<ttl?"Fresh":age<ttl+stale?"Serve stale and revalidate":"Expired"
  return <section className="w-full max-w-3xl mx-auto rounded-2xl border border-zinc-500/25 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 text-sm p-5 sm:p-7 space-y-5 shadow-sm [overflow-wrap:anywhere] [&_label]:block [&_label]:font-medium [&_input:not([type=checkbox])]:w-full [&_textarea]:w-full [&_select]:w-full [&_input]:accent-sky-500 [&_input]:rounded-lg [&_select]:rounded-lg [&_textarea]:rounded-lg [&_input]:border [&_select]:border [&_textarea]:border [&_input]:border-zinc-500/30 [&_textarea]:border-zinc-500/30 [&_select]:border-zinc-500/30 [&_input]:p-2 [&_select]:p-2 [&_textarea]:p-3 [&_textarea]:font-mono [&_input]:mt-2 [&_select]:mt-2 [&_textarea]:mt-2 [&_option]:text-black [&_option]:bg-white [&_button]:rounded-lg [&_button]:py-2 [&_button]:px-3 [&_button]:bg-zinc-100 dark:[&_button]:bg-zinc-800 [&_button:hover]:underline [&_button[aria-pressed=true]]:bg-sky-600 [&_button[aria-pressed=true]]:text-white [&_small]:text-zinc-500 dark:[&_small]:text-zinc-400 [&_pre]:whitespace-pre-wrap [&_pre]:text-xs [&_pre]:leading-6">
    <header className="flex items-center gap-3"><span className="h-5 w-1 rounded-full bg-sky-500"/><h2 className="text-xl font-semibold tracking-tight">Cache Lifetime Planner</h2></header>
    <div className="min-w-0 rounded-xl border border-zinc-500/25 bg-zinc-500/5 p-4 space-y-3"><strong className="block text-3xl tracking-tight font-semibold tabular-nums">{state}</strong><div className="relative flex h-6 bg-zinc-500/20 rounded"><i className="bg-sky-500" style={{width:ttl/3+"%"}}/><i className="bg-amber-500" style={{width:stale/3+"%"}}/><span className="absolute h-9 -top-1 border-l-2" style={{left:age/3+"%"}}/></div><label>Age in seconds · {age}<input type="range" min="0" max="300" value={age} onChange={e=>setAge(Number(e.target.value))} /></label></div><div className="grid gap-4 sm:grid-cols-2"><label>Fresh lifetime · {ttl}<input type="range" min="0" max="180" value={ttl} onChange={e=>setTtl(Number(e.target.value))} /></label><label>Stale window · {stale}<input type="range" min="0" max="120" value={stale} onChange={e=>setStale(Number(e.target.value))} /></label></div><code>Cache-Control: max-age={ttl}, stale-while-revalidate={stale}</code>
  </section>
}
