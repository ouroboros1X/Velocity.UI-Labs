"use client"
import {useState} from "react"

export default function Demo(_props: {variant?:string} = {}) {
  const [x,setX] = useState(6)
  const [y,setY] = useState(15)
  const [blur,setBlur] = useState(32)
  const [alpha,setAlpha] = useState(25)
  const shadow=x+"px "+y+"px "+blur+"px rgba(0,0,0,"+alpha/100+")"
  return <section className="w-full max-w-3xl mx-auto rounded-2xl border border-zinc-500/25 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 text-sm p-5 sm:p-7 space-y-5 shadow-sm [overflow-wrap:anywhere] [&_label]:block [&_label]:font-medium [&_input:not([type=checkbox])]:w-full [&_textarea]:w-full [&_select]:w-full [&_input]:accent-violet-500 [&_input]:rounded-lg [&_select]:rounded-lg [&_textarea]:rounded-lg [&_input]:border [&_select]:border [&_textarea]:border [&_input]:border-zinc-500/30 [&_textarea]:border-zinc-500/30 [&_select]:border-zinc-500/30 [&_input]:p-2 [&_select]:p-2 [&_textarea]:p-3 [&_textarea]:font-mono [&_input]:mt-2 [&_select]:mt-2 [&_textarea]:mt-2 [&_option]:text-black [&_option]:bg-white [&_button]:rounded-lg [&_button]:py-2 [&_button]:px-3 [&_button]:bg-zinc-100 dark:[&_button]:bg-zinc-800 [&_button:hover]:underline [&_button[aria-pressed=true]]:bg-violet-600 [&_button[aria-pressed=true]]:text-white [&_small]:text-zinc-500 dark:[&_small]:text-zinc-400 [&_pre]:whitespace-pre-wrap [&_pre]:text-xs [&_pre]:leading-6">
    <header className="flex items-center gap-3"><span className="h-5 w-1 rounded-full bg-violet-500"/><h2 className="text-xl font-semibold tracking-tight">Elevation Mixer</h2></header>
    <div className="grid gap-4 sm:grid-cols-2"><div className="bg-zinc-200 grid place-items-center rounded-xl min-h-56 overflow-hidden"><div className="p-8 bg-white text-zinc-800 rounded-2xl" style={{boxShadow:shadow}}>Elevation</div></div><div className="min-w-0 rounded-xl border border-zinc-500/25 bg-zinc-500/5 p-4 space-y-3"><label>Horizontal · {x}<input type="range" min="-40" max="40" value={x} onChange={e=>setX(Number(e.target.value))} /></label><label>Vertical · {y}<input type="range" min="-40" max="40" value={y} onChange={e=>setY(Number(e.target.value))} /></label><label>Blur · {blur}<input type="range" min="0" max="60" value={blur} onChange={e=>setBlur(Number(e.target.value))} /></label><label>Opacity · {alpha}<input type="range" min="0" max="100" value={alpha} onChange={e=>setAlpha(Number(e.target.value))} /></label></div></div><code>box-shadow: {shadow};</code>
  </section>
}
