"use client"
import {useState} from "react"

export default function Demo(_props: {variant?:string} = {}) {
  const [x,setX] = useState(32)
  const [y,setY] = useState(5)
  const [u,setU] = useState(50)
  const [v,setV] = useState(93)
  const path="M0 100 C"+[x,100-y,u,100-v,100,0].join(" ")
  return <section className="w-full max-w-3xl mx-auto rounded-2xl border border-zinc-500/25 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 text-sm p-5 sm:p-7 space-y-5 shadow-sm [overflow-wrap:anywhere] [&_label]:block [&_label]:font-medium [&_input:not([type=checkbox])]:w-full [&_textarea]:w-full [&_select]:w-full [&_input]:accent-violet-500 [&_input]:rounded-lg [&_select]:rounded-lg [&_textarea]:rounded-lg [&_input]:border [&_select]:border [&_textarea]:border [&_input]:border-zinc-500/30 [&_textarea]:border-zinc-500/30 [&_select]:border-zinc-500/30 [&_input]:p-2 [&_select]:p-2 [&_textarea]:p-3 [&_textarea]:font-mono [&_input]:mt-2 [&_select]:mt-2 [&_textarea]:mt-2 [&_option]:text-black [&_option]:bg-white [&_button]:rounded-lg [&_button]:py-2 [&_button]:px-3 [&_button]:bg-zinc-100 dark:[&_button]:bg-zinc-800 [&_button:hover]:underline [&_button[aria-pressed=true]]:bg-violet-600 [&_button[aria-pressed=true]]:text-white [&_small]:text-zinc-500 dark:[&_small]:text-zinc-400 [&_pre]:whitespace-pre-wrap [&_pre]:text-xs [&_pre]:leading-6">
    <header className="flex items-center gap-3"><span className="h-5 w-1 rounded-full bg-violet-500"/><h2 className="text-xl font-semibold tracking-tight">Cubic Curve Studio</h2></header>
    <div className="grid gap-4 sm:grid-cols-2"><svg className="bg-violet-500/5 w-full" viewBox="-5 -5 110 110"><path d={path} stroke="#8b5cf6" strokeWidth="2" fill="none"/><path stroke="currentColor" strokeDasharray="2" fill="none" d={"M0 100L"+x+" "+(100-y)+" M100 0L"+u+" "+(100-v)}/><circle cx={x} cy={100-y} r="3" fill="currentColor"/><circle cx={u} cy={100-v} r="3" fill="currentColor"/></svg><div className="min-w-0 rounded-xl border border-zinc-500/25 bg-zinc-500/5 p-4 space-y-3"><label>Start X · {x}<input type="range" min="0" max="100" value={x} onChange={e=>setX(Number(e.target.value))} /></label><label>Start Y · {y}<input type="range" min="0" max="100" value={y} onChange={e=>setY(Number(e.target.value))} /></label><label>End X · {u}<input type="range" min="0" max="100" value={u} onChange={e=>setU(Number(e.target.value))} /></label><label>End Y · {v}<input type="range" min="0" max="100" value={v} onChange={e=>setV(Number(e.target.value))} /></label></div></div><code>cubic-bezier({[x,y,u,v].map(n=>n/100).join(", ")})</code>
  </section>
}
