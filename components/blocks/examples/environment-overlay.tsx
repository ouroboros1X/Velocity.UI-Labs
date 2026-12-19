"use client"
import {useState} from "react"

export default function Demo(_props: {variant?:string} = {}) {
  const [base,setBase] = useState("REGION=EU\nPORT=3000\nDEBUG=false")
  const [local,setLocal] = useState("PORT=4000\nDEBUG=true")
  const [only,setOnly] = useState(false)
  
  const parse=(s:string)=>Object.fromEntries(s.split("\n").filter(l=>l.includes("=")).map(l=>[l.slice(0,l.indexOf("=")).trim(),l.slice(l.indexOf("=")+1)]))
  const defaults=parse(base),merged={...defaults,...parse(local)}
  return <section className="w-full max-w-3xl mx-auto rounded-2xl border border-zinc-500/25 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 text-sm p-5 sm:p-7 space-y-5 shadow-sm [overflow-wrap:anywhere] [&_label]:block [&_label]:font-medium [&_input:not([type=checkbox])]:w-full [&_textarea]:w-full [&_select]:w-full [&_input]:accent-sky-500 [&_input]:rounded-lg [&_select]:rounded-lg [&_textarea]:rounded-lg [&_input]:border [&_select]:border [&_textarea]:border [&_input]:border-zinc-500/30 [&_textarea]:border-zinc-500/30 [&_select]:border-zinc-500/30 [&_input]:p-2 [&_select]:p-2 [&_textarea]:p-3 [&_textarea]:font-mono [&_input]:mt-2 [&_select]:mt-2 [&_textarea]:mt-2 [&_option]:text-black [&_option]:bg-white [&_button]:rounded-lg [&_button]:py-2 [&_button]:px-3 [&_button]:bg-zinc-100 dark:[&_button]:bg-zinc-800 [&_button:hover]:underline [&_button[aria-pressed=true]]:bg-sky-600 [&_button[aria-pressed=true]]:text-white [&_small]:text-zinc-500 dark:[&_small]:text-zinc-400 [&_pre]:whitespace-pre-wrap [&_pre]:text-xs [&_pre]:leading-6">
    <header className="flex items-center gap-3"><span className="h-5 w-1 rounded-full bg-sky-500"/><h2 className="text-xl font-semibold tracking-tight">Environment Overrides</h2></header>
    <div className="grid gap-4 sm:grid-cols-2"><label>Base configuration<textarea rows={6} spellCheck={false} value={base} onChange={e=>setBase(e.target.value)} /></label><label>Local values<textarea rows={6} spellCheck={false} value={local} onChange={e=>setLocal(e.target.value)} /></label></div><div className="min-w-0 rounded-xl border border-zinc-500/25 bg-zinc-500/5 p-4 space-y-3"><div className="flex flex-wrap gap-3 items-center justify-between"><b>Effective settings</b><label><input type="checkbox" checked={only} onChange={e=>setOnly(e.target.checked)} /> Changes only</label></div>{Object.entries(merged).filter(([k,v])=>!only||defaults[k]!==v).map(([k,v])=><div className="flex justify-between" key={k}><code>{k}</code><span>{defaults[k]!==v&&<del className="opacity-50">{defaults[k]}</del>} {v}</span></div>)}</div>
  </section>
}
