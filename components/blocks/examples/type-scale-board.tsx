"use client"
import {useState} from "react"

export default function Demo(_props: {variant?:string} = {}) {
  const [base,setBase] = useState(16)
  const [ratio,setRatio] = useState(125)
  const [text,setText] = useState("Studio Atlas")

  return <section className="w-full max-w-3xl mx-auto rounded-2xl border border-zinc-500/25 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 text-sm p-5 sm:p-7 space-y-5 shadow-sm [overflow-wrap:anywhere] [&_label]:block [&_label]:font-medium [&_input:not([type=checkbox])]:w-full [&_textarea]:w-full [&_select]:w-full [&_input]:accent-violet-500 [&_input]:rounded-lg [&_select]:rounded-lg [&_textarea]:rounded-lg [&_input]:border [&_select]:border [&_textarea]:border [&_input]:border-zinc-500/30 [&_textarea]:border-zinc-500/30 [&_select]:border-zinc-500/30 [&_input]:p-2 [&_select]:p-2 [&_textarea]:p-3 [&_textarea]:font-mono [&_input]:mt-2 [&_select]:mt-2 [&_textarea]:mt-2 [&_option]:text-black [&_option]:bg-white [&_button]:rounded-lg [&_button]:py-2 [&_button]:px-3 [&_button]:bg-zinc-100 dark:[&_button]:bg-zinc-800 [&_button:hover]:underline [&_button[aria-pressed=true]]:bg-violet-600 [&_button[aria-pressed=true]]:text-white [&_small]:text-zinc-500 dark:[&_small]:text-zinc-400 [&_pre]:whitespace-pre-wrap [&_pre]:text-xs [&_pre]:leading-6">
    <header className="flex items-center gap-3"><span className="h-5 w-1 rounded-full bg-violet-500"/><h2 className="text-xl font-semibold tracking-tight">Type Scale Board</h2></header>
    <div className="grid gap-4 sm:grid-cols-2"><label>Base pixels · {base}<input type="range" min="12" max="22" value={base} onChange={e=>setBase(Number(e.target.value))} /></label><label>Scale percent · {ratio}<input type="range" min="105" max="140" value={ratio} onChange={e=>setRatio(Number(e.target.value))} /></label></div><label>Specimen<input type="text" value={text} onChange={e=>setText(e.target.value)} /></label>{[4,3,2,1,0].map(i=>{const px=base*(ratio/100)**i;return <div className="border-t border-zinc-500/20 py-2" key={i}><small>{px.toFixed(1)} px · {(px/16).toFixed(2)} rem</small><p style={{fontSize:px,lineHeight:1.2}}>{text}</p></div>})}
  </section>
}
