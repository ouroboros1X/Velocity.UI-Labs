"use client"
import {useState} from "react"

export default function Demo(_props: {variant?:string} = {}) {
  const [colors,setColors] = useState(["#234b46", "#97c197", "#edddac", "#e18749", "#b83834"])
  const [locks,setLocks] = useState([0])

  return <section className="w-full max-w-3xl mx-auto rounded-2xl border border-zinc-500/25 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 text-sm p-5 sm:p-7 space-y-5 shadow-sm [overflow-wrap:anywhere] [&_label]:block [&_label]:font-medium [&_input:not([type=checkbox])]:w-full [&_textarea]:w-full [&_select]:w-full [&_input]:accent-violet-500 [&_input]:rounded-lg [&_select]:rounded-lg [&_textarea]:rounded-lg [&_input]:border [&_select]:border [&_textarea]:border [&_input]:border-zinc-500/30 [&_textarea]:border-zinc-500/30 [&_select]:border-zinc-500/30 [&_input]:p-2 [&_select]:p-2 [&_textarea]:p-3 [&_textarea]:font-mono [&_input]:mt-2 [&_select]:mt-2 [&_textarea]:mt-2 [&_option]:text-black [&_option]:bg-white [&_button]:rounded-lg [&_button]:py-2 [&_button]:px-3 [&_button]:bg-zinc-100 dark:[&_button]:bg-zinc-800 [&_button:hover]:underline [&_button[aria-pressed=true]]:bg-violet-600 [&_button[aria-pressed=true]]:text-white [&_small]:text-zinc-500 dark:[&_small]:text-zinc-400 [&_pre]:whitespace-pre-wrap [&_pre]:text-xs [&_pre]:leading-6">
    <header className="flex items-center gap-3"><span className="h-5 w-1 rounded-full bg-violet-500"/><h2 className="text-xl font-semibold tracking-tight">Palette Lock Board</h2></header>
    <div className="flex gap-1">{colors.map((color,i)=><div key={i} className="flex-1 min-w-0 text-center"><div style={{background:color}} className="h-44 rounded-xl"/><p className="text-xs py-3">{color}</p><button aria-pressed={locks.includes(i)} aria-label={"Lock "+color} onClick={()=>setLocks(locks.includes(i)?locks.filter(n=>n!==i):[...locks,i])}>{locks.includes(i)?"Held":"Free"}</button></div>)}</div><div className="flex flex-wrap gap-3 items-center justify-between"><button onClick={()=>setColors(colors.map((c,i)=>locks.includes(i)?c:"#"+Math.floor(Math.random()*16777216).toString(16).padStart(6,"0")))}>Shuffle free colors</button><button onClick={()=>setLocks([])}>Unlock all</button></div>
  </section>
}
