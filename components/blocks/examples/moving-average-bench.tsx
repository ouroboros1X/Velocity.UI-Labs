"use client"
import {useState} from "react"

export default function Demo(_props: {variant?:string} = {}) {
  const [window,setWindow] = useState(4)
  const [raw,setRaw] = useState(true)
  const data=[21,54,27,80,15,36,60,32,75,46,90,59,80]
  const avg=data.map((_,i)=>{const slice=data.slice(Math.max(0,i-window+1),i+1);return slice.reduce((a,b)=>a+b)/slice.length})
  const line=(v:number[])=>v.map((n,i)=>i*20+","+(100-n)).join(" ")
  return <section className="w-full max-w-3xl mx-auto rounded-2xl border border-zinc-500/25 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 text-sm p-5 sm:p-7 space-y-5 shadow-sm [overflow-wrap:anywhere] [&_label]:block [&_label]:font-medium [&_input:not([type=checkbox])]:w-full [&_textarea]:w-full [&_select]:w-full [&_input]:accent-emerald-500 [&_input]:rounded-lg [&_select]:rounded-lg [&_textarea]:rounded-lg [&_input]:border [&_select]:border [&_textarea]:border [&_input]:border-zinc-500/30 [&_textarea]:border-zinc-500/30 [&_select]:border-zinc-500/30 [&_input]:p-2 [&_select]:p-2 [&_textarea]:p-3 [&_textarea]:font-mono [&_input]:mt-2 [&_select]:mt-2 [&_textarea]:mt-2 [&_option]:text-black [&_option]:bg-white [&_button]:rounded-lg [&_button]:py-2 [&_button]:px-3 [&_button]:bg-zinc-100 dark:[&_button]:bg-zinc-800 [&_button:hover]:underline [&_button[aria-pressed=true]]:bg-emerald-600 [&_button[aria-pressed=true]]:text-white [&_small]:text-zinc-500 dark:[&_small]:text-zinc-400 [&_pre]:whitespace-pre-wrap [&_pre]:text-xs [&_pre]:leading-6">
    <header className="flex items-center gap-3"><span className="h-5 w-1 rounded-full bg-emerald-500"/><h2 className="text-xl font-semibold tracking-tight">Moving Average Chart</h2></header>
    <div className="flex flex-wrap gap-3 items-center justify-between"><strong className="block text-3xl tracking-tight font-semibold tabular-nums">{avg.at(-1)?.toFixed(1)}</strong><label><input type="checkbox" checked={raw} onChange={e=>setRaw(e.target.checked)} /> Raw readings</label></div><svg viewBox="0 0 240 100" className="w-full bg-zinc-500/5 rounded-lg" fill="none">{raw&&<polyline points={line(data)} stroke="currentColor" opacity=".4"/>}<polyline points={line(avg)} stroke="#10b981" strokeWidth="2"/></svg><label>Window · {window}<input type="range" min="1" max="10" value={window} onChange={e=>setWindow(Number(e.target.value))} /></label>
  </section>
}
