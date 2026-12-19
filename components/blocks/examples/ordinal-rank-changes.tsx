"use client"
import {useState} from "react"

export default function Demo(_props: {variant?:string} = {}) {
  const [period,setPeriod] = useState("Week")
  const [up,setUp] = useState(false)
  const ranks=["Orbit","Flow","Hive","Relay","Leaf"].map((name,i)=>({name,start:i+1,count:(period==="Week"?[29,35,24,44,12]:[201,90,120,80,130])[i]})).sort((a,b)=>b.count-a.count)
  return <section className="w-full max-w-3xl mx-auto rounded-2xl border border-zinc-500/25 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 text-sm p-5 sm:p-7 space-y-5 shadow-sm [overflow-wrap:anywhere] [&_label]:block [&_label]:font-medium [&_input:not([type=checkbox])]:w-full [&_textarea]:w-full [&_select]:w-full [&_input]:accent-emerald-500 [&_input]:rounded-lg [&_select]:rounded-lg [&_textarea]:rounded-lg [&_input]:border [&_select]:border [&_textarea]:border [&_input]:border-zinc-500/30 [&_textarea]:border-zinc-500/30 [&_select]:border-zinc-500/30 [&_input]:p-2 [&_select]:p-2 [&_textarea]:p-3 [&_textarea]:font-mono [&_input]:mt-2 [&_select]:mt-2 [&_textarea]:mt-2 [&_option]:text-black [&_option]:bg-white [&_button]:rounded-lg [&_button]:py-2 [&_button]:px-3 [&_button]:bg-zinc-100 dark:[&_button]:bg-zinc-800 [&_button:hover]:underline [&_button[aria-pressed=true]]:bg-emerald-600 [&_button[aria-pressed=true]]:text-white [&_small]:text-zinc-500 dark:[&_small]:text-zinc-400 [&_pre]:whitespace-pre-wrap [&_pre]:text-xs [&_pre]:leading-6">
    <header className="flex items-center gap-3"><span className="h-5 w-1 rounded-full bg-emerald-500"/><h2 className="text-xl font-semibold tracking-tight">Leaderboard Movement</h2></header>
    <div className="flex flex-wrap gap-3 items-center justify-between">{["Week","Month"].map(p=><button key={p} aria-pressed={period===p} onClick={()=>setPeriod(p)}>{p}</button>)}<label><input type="checkbox" checked={up} onChange={e=>setUp(e.target.checked)} /> Risers only</label></div>{ranks.map((x,i)=>{const d=x.start-i-1;return (!up||d>0)&&<div className="grid grid-cols-4 p-3 rounded-lg bg-zinc-500/5" key={x.name}><small>#{i+1}</small><b>{x.name}</b><span>{x.count} pts</span><span className={d>0?"text-emerald-600":""}>{d>0?"↑ "+d:d<0?"↓ "+(-d):"—"}</span></div>})}
  </section>
}
