"use client"
import {useState} from "react"

export default function Demo(_props: {variant?:string} = {}) {
  const [width,setWidth] = useState(1280)
  const [count,setCount] = useState(12)
  const [gap,setGap] = useState(20)
  const [margin,setMargin] = useState(40)
  const col=(width-margin*2-gap*(count-1))/count
  return <section className="w-full max-w-3xl mx-auto rounded-2xl border border-zinc-500/25 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 text-sm p-5 sm:p-7 space-y-5 shadow-sm [overflow-wrap:anywhere] [&_label]:block [&_label]:font-medium [&_input:not([type=checkbox])]:w-full [&_textarea]:w-full [&_select]:w-full [&_input]:accent-violet-500 [&_input]:rounded-lg [&_select]:rounded-lg [&_textarea]:rounded-lg [&_input]:border [&_select]:border [&_textarea]:border [&_input]:border-zinc-500/30 [&_textarea]:border-zinc-500/30 [&_select]:border-zinc-500/30 [&_input]:p-2 [&_select]:p-2 [&_textarea]:p-3 [&_textarea]:font-mono [&_input]:mt-2 [&_select]:mt-2 [&_textarea]:mt-2 [&_option]:text-black [&_option]:bg-white [&_button]:rounded-lg [&_button]:py-2 [&_button]:px-3 [&_button]:bg-zinc-100 dark:[&_button]:bg-zinc-800 [&_button:hover]:underline [&_button[aria-pressed=true]]:bg-violet-600 [&_button[aria-pressed=true]]:text-white [&_small]:text-zinc-500 dark:[&_small]:text-zinc-400 [&_pre]:whitespace-pre-wrap [&_pre]:text-xs [&_pre]:leading-6">
    <header className="flex items-center gap-3"><span className="h-5 w-1 rounded-full bg-violet-500"/><h2 className="text-xl font-semibold tracking-tight">Column Grid Planner</h2></header>
    <div className="flex flex-wrap gap-3 items-center justify-between">{[390,768,1280,1920].map(w=><button key={w} aria-pressed={w===width} onClick={()=>setWidth(w)}>{w}px</button>)}</div><div className="flex h-40 border border-zinc-500/30" style={{paddingInline:margin/width*100+"%",gap:gap/(width-2*margin)*100+"%"}}>{Array.from({length:count},(_,i)=><i key={i} className="flex-1 bg-violet-500/30"/>)}</div><div className="grid gap-4 sm:grid-cols-2"><label>Columns · {count}<input type="range" min="1" max="12" value={count} onChange={e=>setCount(Number(e.target.value))} /></label><label>Gutter · {gap}<input type="range" min="0" max="24" value={gap} onChange={e=>setGap(Number(e.target.value))} /></label><label>Margin · {margin}<input type="range" min="0" max="48" value={margin} onChange={e=>setMargin(Number(e.target.value))} /></label><div className="min-w-0 rounded-xl border border-zinc-500/25 bg-zinc-500/5 p-4 space-y-3">Column width<strong className="block text-3xl tracking-tight font-semibold tabular-nums">{col.toFixed(1)} px</strong></div></div>
  </section>
}
