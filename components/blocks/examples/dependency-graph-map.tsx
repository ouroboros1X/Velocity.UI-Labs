"use client"
import {useState} from "react"

export default function Demo(_props: {variant?:string} = {}) {
  const [active,setActive] = useState("API")
  
  const services:Record<string,string[]>={Web:["API","Media"],Mobile:["API"],API:["Queue","Store"],Queue:["Store"],Media:["Store"],Store:[]}
  const links=(items:string[])=>items.length?items.map(s=><button className="block w-full" key={s} onClick={()=>setActive(s)}>{s}</button>):<small>None</small>
  return <section className="w-full max-w-3xl mx-auto rounded-2xl border border-zinc-500/25 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 text-sm p-5 sm:p-7 space-y-5 shadow-sm [overflow-wrap:anywhere] [&_label]:block [&_label]:font-medium [&_input:not([type=checkbox])]:w-full [&_textarea]:w-full [&_select]:w-full [&_input]:accent-sky-500 [&_input]:rounded-lg [&_select]:rounded-lg [&_textarea]:rounded-lg [&_input]:border [&_select]:border [&_textarea]:border [&_input]:border-zinc-500/30 [&_textarea]:border-zinc-500/30 [&_select]:border-zinc-500/30 [&_input]:p-2 [&_select]:p-2 [&_textarea]:p-3 [&_textarea]:font-mono [&_input]:mt-2 [&_select]:mt-2 [&_textarea]:mt-2 [&_option]:text-black [&_option]:bg-white [&_button]:rounded-lg [&_button]:py-2 [&_button]:px-3 [&_button]:bg-zinc-100 dark:[&_button]:bg-zinc-800 [&_button:hover]:underline [&_button[aria-pressed=true]]:bg-sky-600 [&_button[aria-pressed=true]]:text-white [&_small]:text-zinc-500 dark:[&_small]:text-zinc-400 [&_pre]:whitespace-pre-wrap [&_pre]:text-xs [&_pre]:leading-6">
    <header className="flex items-center gap-3"><span className="h-5 w-1 rounded-full bg-sky-500"/><h2 className="text-xl font-semibold tracking-tight">Dependency Impact Map</h2></header>
    <label>Service<select value={active} onChange={e=>setActive(e.target.value)}>{Object.keys(services).map(s=><option key={s}>{s}</option>)}</select></label><div className="grid sm:grid-cols-3 gap-3 items-center"><div className="min-w-0 rounded-xl border border-zinc-500/25 bg-zinc-500/5 p-4 space-y-3"><small>Consumers →</small>{links(Object.keys(services).filter(s=>services[s].includes(active)))}</div><div className="bg-sky-600 text-white rounded-xl text-center py-9 text-xl">{active}</div><div className="min-w-0 rounded-xl border border-zinc-500/25 bg-zinc-500/5 p-4 space-y-3"><small>Depends on →</small>{links(services[active])}</div></div>
  </section>
}
