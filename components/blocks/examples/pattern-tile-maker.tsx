"use client"
import {useState} from "react"

export default function Demo(_props: {variant?:string} = {}) {
  const [size,setSize] = useState(20)
  const [line,setLine] = useState(3)
  const [angle,setAngle] = useState(35)
  const [ink,setInk] = useState("#6951cc")
  const bg="repeating-linear-gradient("+angle+"deg,"+ink+" 0 "+line+"px,transparent "+line+"px "+size+"px)"
  return <section className="w-full max-w-3xl mx-auto rounded-2xl border border-zinc-500/25 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 text-sm p-5 sm:p-7 space-y-5 shadow-sm [overflow-wrap:anywhere] [&_label]:block [&_label]:font-medium [&_input:not([type=checkbox])]:w-full [&_textarea]:w-full [&_select]:w-full [&_input]:accent-violet-500 [&_input]:rounded-lg [&_select]:rounded-lg [&_textarea]:rounded-lg [&_input]:border [&_select]:border [&_textarea]:border [&_input]:border-zinc-500/30 [&_textarea]:border-zinc-500/30 [&_select]:border-zinc-500/30 [&_input]:p-2 [&_select]:p-2 [&_textarea]:p-3 [&_textarea]:font-mono [&_input]:mt-2 [&_select]:mt-2 [&_textarea]:mt-2 [&_option]:text-black [&_option]:bg-white [&_button]:rounded-lg [&_button]:py-2 [&_button]:px-3 [&_button]:bg-zinc-100 dark:[&_button]:bg-zinc-800 [&_button:hover]:underline [&_button[aria-pressed=true]]:bg-violet-600 [&_button[aria-pressed=true]]:text-white [&_small]:text-zinc-500 dark:[&_small]:text-zinc-400 [&_pre]:whitespace-pre-wrap [&_pre]:text-xs [&_pre]:leading-6">
    <header className="flex items-center gap-3"><span className="h-5 w-1 rounded-full bg-violet-500"/><h2 className="text-xl font-semibold tracking-tight">Pattern Tile Lab</h2></header>
    <div className="h-44 rounded-lg" style={{background:bg}}/><div className="grid gap-4 sm:grid-cols-2"><label>Repeat · {size}<input type="range" min="10" max="64" value={size} onChange={e=>setSize(Number(e.target.value))} /></label><label>Stripe · {line}<input type="range" min="1" max="9" value={line} onChange={e=>setLine(Number(e.target.value))} /></label><label>Angle · {angle}<input type="range" min="0" max="180" value={angle} onChange={e=>setAngle(Number(e.target.value))} /></label><label>Ink<input type="color" value={ink} onChange={e=>setInk(e.target.value)} /></label></div><div className="min-w-0 rounded-xl border border-zinc-500/25 bg-zinc-500/5 p-4 space-y-3"><code>{bg}</code></div>
  </section>
}
