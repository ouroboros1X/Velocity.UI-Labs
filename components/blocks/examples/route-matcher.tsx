"use client"
import {useState} from "react"

export default function Demo(_props: {variant?:string} = {}) {
  const [route,setRoute] = useState("/teams/:team/posts/:id")
  const [path,setPath] = useState("/teams/atlas/posts/42")
  
  const parts=(s:string)=>s.split("/").filter(Boolean)
  const pattern=parts(route),values=parts(path.split("?")[0])
  const match=pattern.length===values.length&&pattern.every((p,i)=>p.startsWith(":")||p===values[i])
  return <section className="w-full max-w-3xl mx-auto rounded-2xl border border-zinc-500/25 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 text-sm p-5 sm:p-7 space-y-5 shadow-sm [overflow-wrap:anywhere] [&_label]:block [&_label]:font-medium [&_input:not([type=checkbox])]:w-full [&_textarea]:w-full [&_select]:w-full [&_input]:accent-sky-500 [&_input]:rounded-lg [&_select]:rounded-lg [&_textarea]:rounded-lg [&_input]:border [&_select]:border [&_textarea]:border [&_input]:border-zinc-500/30 [&_textarea]:border-zinc-500/30 [&_select]:border-zinc-500/30 [&_input]:p-2 [&_select]:p-2 [&_textarea]:p-3 [&_textarea]:font-mono [&_input]:mt-2 [&_select]:mt-2 [&_textarea]:mt-2 [&_option]:text-black [&_option]:bg-white [&_button]:rounded-lg [&_button]:py-2 [&_button]:px-3 [&_button]:bg-zinc-100 dark:[&_button]:bg-zinc-800 [&_button:hover]:underline [&_button[aria-pressed=true]]:bg-sky-600 [&_button[aria-pressed=true]]:text-white [&_small]:text-zinc-500 dark:[&_small]:text-zinc-400 [&_pre]:whitespace-pre-wrap [&_pre]:text-xs [&_pre]:leading-6">
    <header className="flex items-center gap-3"><span className="h-5 w-1 rounded-full bg-sky-500"/><h2 className="text-xl font-semibold tracking-tight">Route Parameter Inspector</h2></header>
    <label>Pattern<input type="text" value={route} onChange={e=>setRoute(e.target.value)} /></label><label>Request<input type="text" value={path} onChange={e=>setPath(e.target.value)} /></label><div className="min-w-0 rounded-xl border border-zinc-500/25 bg-zinc-500/5 p-4 space-y-3"><strong className="block text-3xl tracking-tight font-semibold tabular-nums">{match?"Matched":"No match"}</strong><div className="flex flex-wrap gap-2">{pattern.map((p,i)=><div className="rounded-lg bg-sky-500/10 p-3" key={i}><small>{p}</small><p>{values[i]||"Missing"}</p></div>)}</div></div>
  </section>
}
