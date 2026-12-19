"use client"
import {useState} from "react"

export default function Demo(_props: {variant?:string} = {}) {
  const [x,setX] = useState(1)
  const [y,setY] = useState(-2)
  const [n,setN] = useState(0)
  const [a,b]=[[3,4],[-4,1],[2,-3],[-1,-4]][n]
  return <section className="w-full max-w-3xl mx-auto rounded-2xl border border-zinc-500/25 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 text-sm p-5 sm:p-7 space-y-5 shadow-sm [overflow-wrap:anywhere] [&_label]:block [&_label]:font-medium [&_input:not([type=checkbox])]:w-full [&_textarea]:w-full [&_select]:w-full [&_input]:accent-amber-500 [&_input]:rounded-lg [&_select]:rounded-lg [&_textarea]:rounded-lg [&_input]:border [&_select]:border [&_textarea]:border [&_input]:border-zinc-500/30 [&_textarea]:border-zinc-500/30 [&_select]:border-zinc-500/30 [&_input]:p-2 [&_select]:p-2 [&_textarea]:p-3 [&_textarea]:font-mono [&_input]:mt-2 [&_select]:mt-2 [&_textarea]:mt-2 [&_option]:text-black [&_option]:bg-white [&_button]:rounded-lg [&_button]:py-2 [&_button]:px-3 [&_button]:bg-zinc-100 dark:[&_button]:bg-zinc-800 [&_button:hover]:underline [&_button[aria-pressed=true]]:bg-amber-600 [&_button[aria-pressed=true]]:text-white [&_small]:text-zinc-500 dark:[&_small]:text-zinc-400 [&_pre]:whitespace-pre-wrap [&_pre]:text-xs [&_pre]:leading-6">
    <header className="flex items-center gap-3"><span className="h-5 w-1 rounded-full bg-amber-500"/><h2 className="text-xl font-semibold tracking-tight">Coordinate Plane Challenge</h2></header>
    <div className="grid gap-4 sm:grid-cols-2"><svg viewBox="-55 -55 110 110" className="bg-zinc-500/5 w-full"><path d="M-50 0H50 M0 -50V50" stroke="currentColor"/><circle cx={a*10} cy={-b*10} r="5" stroke="currentColor" fill="none"/><circle cx={x*10} cy={-y*10} r="3" fill="orange"/></svg><div className="min-w-0 rounded-xl border border-zinc-500/25 bg-zinc-500/5 p-4 space-y-3"><small>Target {n+1} / 4</small><strong className="block text-3xl tracking-tight font-semibold tabular-nums">({a}, {b})</strong><label>X axis · {x}<input type="range" min="-5" max="5" value={x} onChange={e=>setX(Number(e.target.value))} /></label><label>Y axis · {y}<input type="range" min="-5" max="5" value={y} onChange={e=>setY(Number(e.target.value))} /></label><button disabled={x!==a||y!==b} onClick={()=>setN((n+1)%4)}>{x===a&&y===b?"Matched · Next":"Match the point"}</button></div></div>
  </section>
}
