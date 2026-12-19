"use client"
import {useState} from "react"

export default function Demo(_props: {variant?:string} = {}) {
  const [delay,setDelay] = useState(80)
  const [parallel,setParallel] = useState(true)
  
  const requests=[["Document",110],["Styles",60],["Script",135],["Fonts",90]] as const
  let end=0
  const bars=requests.map(([name,n],i)=>{const start=i&&parallel?110+delay:end;end=start+n+delay;return {name,start,end}})
  const total=Math.max(...bars.map(b=>b.end))
  return <section className="w-full max-w-3xl mx-auto rounded-2xl border border-zinc-500/25 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 text-sm p-5 sm:p-7 space-y-5 shadow-sm [overflow-wrap:anywhere] [&_label]:block [&_label]:font-medium [&_input:not([type=checkbox])]:w-full [&_textarea]:w-full [&_select]:w-full [&_input]:accent-sky-500 [&_input]:rounded-lg [&_select]:rounded-lg [&_textarea]:rounded-lg [&_input]:border [&_select]:border [&_textarea]:border [&_input]:border-zinc-500/30 [&_textarea]:border-zinc-500/30 [&_select]:border-zinc-500/30 [&_input]:p-2 [&_select]:p-2 [&_textarea]:p-3 [&_textarea]:font-mono [&_input]:mt-2 [&_select]:mt-2 [&_textarea]:mt-2 [&_option]:text-black [&_option]:bg-white [&_button]:rounded-lg [&_button]:py-2 [&_button]:px-3 [&_button]:bg-zinc-100 dark:[&_button]:bg-zinc-800 [&_button:hover]:underline [&_button[aria-pressed=true]]:bg-sky-600 [&_button[aria-pressed=true]]:text-white [&_small]:text-zinc-500 dark:[&_small]:text-zinc-400 [&_pre]:whitespace-pre-wrap [&_pre]:text-xs [&_pre]:leading-6">
    <header className="flex items-center gap-3"><span className="h-5 w-1 rounded-full bg-sky-500"/><h2 className="text-xl font-semibold tracking-tight">Request Waterfall</h2></header>
    <div className="flex flex-wrap gap-3 items-center justify-between"><strong className="block text-3xl tracking-tight font-semibold tabular-nums">{total} ms</strong><label><input type="checkbox" checked={parallel} onChange={e=>setParallel(e.target.checked)} /> Parallel assets</label></div>{bars.map(b=><div key={b.name}><div className="flex flex-wrap gap-3 items-center justify-between"><span>{b.name}</span><small>{b.start}–{b.end} ms</small></div><div className="bg-sky-500 rounded h-3" style={{marginLeft:b.start/total*100+"%",width:(b.end-b.start)/total*100+"%"}}/></div>)}<label>Latency in ms · {delay}<input type="range" min="0" max="400" value={delay} onChange={e=>setDelay(Number(e.target.value))} /></label>
  </section>
}
