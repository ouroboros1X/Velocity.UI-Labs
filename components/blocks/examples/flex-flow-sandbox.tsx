"use client"
import {useState} from "react"

export default function Demo(_props: {variant?:string} = {}) {
  const [axis,setAxis] = useState("row")
  const [align,setAlign] = useState("center")
  const [justify,setJustify] = useState("space-between")
  const [gap,setGap] = useState(6)

  return <section className="w-full max-w-3xl mx-auto rounded-2xl border border-zinc-500/25 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 text-sm p-5 sm:p-7 space-y-5 shadow-sm [overflow-wrap:anywhere] [&_label]:block [&_label]:font-medium [&_input:not([type=checkbox])]:w-full [&_textarea]:w-full [&_select]:w-full [&_input]:accent-violet-500 [&_input]:rounded-lg [&_select]:rounded-lg [&_textarea]:rounded-lg [&_input]:border [&_select]:border [&_textarea]:border [&_input]:border-zinc-500/30 [&_textarea]:border-zinc-500/30 [&_select]:border-zinc-500/30 [&_input]:p-2 [&_select]:p-2 [&_textarea]:p-3 [&_textarea]:font-mono [&_input]:mt-2 [&_select]:mt-2 [&_textarea]:mt-2 [&_option]:text-black [&_option]:bg-white [&_button]:rounded-lg [&_button]:py-2 [&_button]:px-3 [&_button]:bg-zinc-100 dark:[&_button]:bg-zinc-800 [&_button:hover]:underline [&_button[aria-pressed=true]]:bg-violet-600 [&_button[aria-pressed=true]]:text-white [&_small]:text-zinc-500 dark:[&_small]:text-zinc-400 [&_pre]:whitespace-pre-wrap [&_pre]:text-xs [&_pre]:leading-6">
    <header className="flex items-center gap-3"><span className="h-5 w-1 rounded-full bg-violet-500"/><h2 className="text-xl font-semibold tracking-tight">Flex Flow Sandbox</h2></header>
    <div className="h-64 border border-dashed rounded-xl p-4 flex" style={{flexDirection:axis==="row"?"row":"column",alignItems:align,justifyContent:justify,gap}}>{["A","B","C"].map((l,i)=><span key={l} style={{padding:10+4*i}} className="rounded-lg bg-violet-600 text-white">{l}</span>)}</div><div className="grid gap-4 sm:grid-cols-2"><label>Direction<select value={axis} onChange={e=>setAxis(e.target.value)}><option>row</option><option>column</option></select></label><label>Align items<select value={align} onChange={e=>setAlign(e.target.value)}><option>flex-start</option><option>center</option><option>flex-end</option><option>stretch</option></select></label><label>Justify<select value={justify} onChange={e=>setJustify(e.target.value)}><option>flex-start</option><option>center</option><option>flex-end</option><option>space-between</option><option>space-around</option></select></label><label>Gap · {gap}<input type="range" min="0" max="20" value={gap} onChange={e=>setGap(Number(e.target.value))} /></label></div>
  </section>
}
