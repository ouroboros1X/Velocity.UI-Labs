"use client"
import {useState} from "react"

export default function Demo(_props: {variant?:string} = {}) {
  const [unit,setUnit] = useState(4)
  const [rem,setRem] = useState(false)

  return <section className="w-full max-w-3xl mx-auto rounded-2xl border border-zinc-500/25 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 text-sm p-5 sm:p-7 space-y-5 shadow-sm [overflow-wrap:anywhere] [&_label]:block [&_label]:font-medium [&_input:not([type=checkbox])]:w-full [&_textarea]:w-full [&_select]:w-full [&_input]:accent-violet-500 [&_input]:rounded-lg [&_select]:rounded-lg [&_textarea]:rounded-lg [&_input]:border [&_select]:border [&_textarea]:border [&_input]:border-zinc-500/30 [&_textarea]:border-zinc-500/30 [&_select]:border-zinc-500/30 [&_input]:p-2 [&_select]:p-2 [&_textarea]:p-3 [&_textarea]:font-mono [&_input]:mt-2 [&_select]:mt-2 [&_textarea]:mt-2 [&_option]:text-black [&_option]:bg-white [&_button]:rounded-lg [&_button]:py-2 [&_button]:px-3 [&_button]:bg-zinc-100 dark:[&_button]:bg-zinc-800 [&_button:hover]:underline [&_button[aria-pressed=true]]:bg-violet-600 [&_button[aria-pressed=true]]:text-white [&_small]:text-zinc-500 dark:[&_small]:text-zinc-400 [&_pre]:whitespace-pre-wrap [&_pre]:text-xs [&_pre]:leading-6">
    <header className="flex items-center gap-3"><span className="h-5 w-1 rounded-full bg-violet-500"/><h2 className="text-xl font-semibold tracking-tight">Spacing Token Ruler</h2></header>
    <div className="grid gap-4 sm:grid-cols-2"><label>Base step · {unit}<input type="range" min="2" max="12" value={unit} onChange={e=>setUnit(Number(e.target.value))} /></label><label><input type="checkbox" checked={rem} onChange={e=>setRem(e.target.checked)} /> Display rem</label></div>{[1,2,3,4,6,8,12,16].map(n=><div key={n} className="grid grid-cols-[60px_1fr_60px] gap-2 items-center"><code>gap-{n}</code><div className="bg-violet-500 h-5 max-w-full" style={{width:unit*n}}/><small>{rem?unit*n/16+"rem":unit*n+"px"}</small></div>)}
  </section>
}
