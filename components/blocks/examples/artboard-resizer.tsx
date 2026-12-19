"use client"
import {useState} from "react"

export default function Demo(_props: {variant?:string} = {}) {
  const [w,setW] = useState(1080)
  const [ratio,setRatio] = useState("16:9")
  const [scale,setScale] = useState(2)
  const [a,b]=ratio.split(":").map(Number);const h=Math.round(w*b/a)
  return <section className="w-full max-w-3xl mx-auto rounded-2xl border border-zinc-500/25 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 text-sm p-5 sm:p-7 space-y-5 shadow-sm [overflow-wrap:anywhere] [&_label]:block [&_label]:font-medium [&_input:not([type=checkbox])]:w-full [&_textarea]:w-full [&_select]:w-full [&_input]:accent-violet-500 [&_input]:rounded-lg [&_select]:rounded-lg [&_textarea]:rounded-lg [&_input]:border [&_select]:border [&_textarea]:border [&_input]:border-zinc-500/30 [&_textarea]:border-zinc-500/30 [&_select]:border-zinc-500/30 [&_input]:p-2 [&_select]:p-2 [&_textarea]:p-3 [&_textarea]:font-mono [&_input]:mt-2 [&_select]:mt-2 [&_textarea]:mt-2 [&_option]:text-black [&_option]:bg-white [&_button]:rounded-lg [&_button]:py-2 [&_button]:px-3 [&_button]:bg-zinc-100 dark:[&_button]:bg-zinc-800 [&_button:hover]:underline [&_button[aria-pressed=true]]:bg-violet-600 [&_button[aria-pressed=true]]:text-white [&_small]:text-zinc-500 dark:[&_small]:text-zinc-400 [&_pre]:whitespace-pre-wrap [&_pre]:text-xs [&_pre]:leading-6">
    <header className="flex items-center gap-3"><span className="h-5 w-1 rounded-full bg-violet-500"/><h2 className="text-xl font-semibold tracking-tight">Artboard Resizer</h2></header>
    <div className="grid gap-4 sm:grid-cols-2"><div className="min-w-0 rounded-xl border border-zinc-500/25 bg-zinc-500/5 p-4 space-y-3"><label>Aspect<select value={ratio} onChange={e=>setRatio(e.target.value)}><option>16:9</option><option>4:3</option><option>1:1</option><option>9:16</option></select></label><label>Width · {w}<input type="range" min="320" max="2400" value={w} onChange={e=>setW(Number(e.target.value))} /></label><label>Export scale · {scale}<input type="range" min="1" max="4" value={scale} onChange={e=>setScale(Number(e.target.value))} /></label></div><div className="grid place-items-center"><div className="grid place-items-center rounded-md bg-violet-500/20" style={{aspectRatio:a/b,width:a>b?"90%":"auto",height:a<=b?200:"auto"}}>{w} × {h}</div></div></div><div className="flex flex-wrap gap-3 items-center justify-between"><b>{w*scale} × {h*scale} px</b><small>{(w*h*scale**2/1e6).toFixed(2)} megapixels</small></div>
  </section>
}
