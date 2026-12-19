"use client"
import {useState} from "react"

export default function Demo(_props: {variant?:string} = {}) {
  const [x,setX] = useState(50)
  const [z,setZ] = useState(-25)
  const [depth,setDepth] = useState(30)

  return <section className="w-full max-w-3xl mx-auto rounded-2xl border border-zinc-500/25 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 text-sm p-5 sm:p-7 space-y-5 shadow-sm [overflow-wrap:anywhere] [&_label]:block [&_label]:font-medium [&_input:not([type=checkbox])]:w-full [&_textarea]:w-full [&_select]:w-full [&_input]:accent-violet-500 [&_input]:rounded-lg [&_select]:rounded-lg [&_textarea]:rounded-lg [&_input]:border [&_select]:border [&_textarea]:border [&_input]:border-zinc-500/30 [&_textarea]:border-zinc-500/30 [&_select]:border-zinc-500/30 [&_input]:p-2 [&_select]:p-2 [&_textarea]:p-3 [&_textarea]:font-mono [&_input]:mt-2 [&_select]:mt-2 [&_textarea]:mt-2 [&_option]:text-black [&_option]:bg-white [&_button]:rounded-lg [&_button]:py-2 [&_button]:px-3 [&_button]:bg-zinc-100 dark:[&_button]:bg-zinc-800 [&_button:hover]:underline [&_button[aria-pressed=true]]:bg-violet-600 [&_button[aria-pressed=true]]:text-white [&_small]:text-zinc-500 dark:[&_small]:text-zinc-400 [&_pre]:whitespace-pre-wrap [&_pre]:text-xs [&_pre]:leading-6">
    <header className="flex items-center gap-3"><span className="h-5 w-1 rounded-full bg-violet-500"/><h2 className="text-xl font-semibold tracking-tight">Isometric Transform Studio</h2></header>
    <div className="grid place-items-center min-h-72 overflow-hidden" style={{perspective:700}}><div className="relative w-44 h-32" style={{transform:"rotateX("+x+"deg) rotateZ("+z+"deg)",transformStyle:"preserve-3d"}}>{["Base","Surface","Content"].map((name,i)=><div key={name} className="absolute inset-0 border rounded-xl bg-violet-600/75 text-white p-4" style={{transform:"translateZ("+i*depth+"px)"}}>{name}</div>)}</div></div><div className="grid gap-4 sm:grid-cols-2"><label>Tilt · {x}<input type="range" min="0" max="75" value={x} onChange={e=>setX(Number(e.target.value))} /></label><label>Spin · {z}<input type="range" min="-90" max="90" value={z} onChange={e=>setZ(Number(e.target.value))} /></label><label>Separation · {depth}<input type="range" min="1" max="48" value={depth} onChange={e=>setDepth(Number(e.target.value))} /></label><button onClick={()=>{setX(0);setZ(0);setDepth(1)}}>Flatten</button></div>
  </section>
}
