"use client"
import {useState} from "react"

export default function Demo(_props: {variant?:string} = {}) {
  const [a,setA] = useState(3)
  const [b,setB] = useState(8)
  const [c,setC] = useState(4)
  const [d,setD] = useState(6)
  const bar=(n:number,m:number)=><div className="flex gap-1">{Array.from({length:m},(_,i)=><div key={i} className={"flex-1 h-10 rounded "+(i<n?"bg-amber-500":"bg-zinc-500/20")}/>)}</div>
  return <section className="w-full max-w-3xl mx-auto rounded-2xl border border-zinc-500/25 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 text-sm p-5 sm:p-7 space-y-5 shadow-sm [overflow-wrap:anywhere] [&_label]:block [&_label]:font-medium [&_input:not([type=checkbox])]:w-full [&_textarea]:w-full [&_select]:w-full [&_input]:accent-amber-500 [&_input]:rounded-lg [&_select]:rounded-lg [&_textarea]:rounded-lg [&_input]:border [&_select]:border [&_textarea]:border [&_input]:border-zinc-500/30 [&_textarea]:border-zinc-500/30 [&_select]:border-zinc-500/30 [&_input]:p-2 [&_select]:p-2 [&_textarea]:p-3 [&_textarea]:font-mono [&_input]:mt-2 [&_select]:mt-2 [&_textarea]:mt-2 [&_option]:text-black [&_option]:bg-white [&_button]:rounded-lg [&_button]:py-2 [&_button]:px-3 [&_button]:bg-zinc-100 dark:[&_button]:bg-zinc-800 [&_button:hover]:underline [&_button[aria-pressed=true]]:bg-amber-600 [&_button[aria-pressed=true]]:text-white [&_small]:text-zinc-500 dark:[&_small]:text-zinc-400 [&_pre]:whitespace-pre-wrap [&_pre]:text-xs [&_pre]:leading-6">
    <header className="flex items-center gap-3"><span className="h-5 w-1 rounded-full bg-amber-500"/><h2 className="text-xl font-semibold tracking-tight">Fraction Tile Lab</h2></header>
    <strong className="block text-3xl tracking-tight font-semibold tabular-nums">{a}/{b} {a*d===c*b?"=":a*d>c*b?">":"<"} {c}/{d}</strong>{bar(a,b)}<div className="grid gap-4 sm:grid-cols-2"><label>Parts A · {a}<input type="range" min="0" max="6" value={a} onChange={e=>setA(Number(e.target.value))} /></label><label>Total A · {b}<input type="range" min="6" max="12" value={b} onChange={e=>setB(Number(e.target.value))} /></label></div>{bar(c,d)}<div className="grid gap-4 sm:grid-cols-2"><label>Parts B · {c}<input type="range" min="0" max="6" value={c} onChange={e=>setC(Number(e.target.value))} /></label><label>Total B · {d}<input type="range" min="6" max="12" value={d} onChange={e=>setD(Number(e.target.value))} /></label></div>
  </section>
}
