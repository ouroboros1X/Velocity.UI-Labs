"use client"
import {useState} from "react"

export default function Demo(_props: {variant?:string} = {}) {
  const [version,setVersion] = useState("1.4.0")
  const [kind,setKind] = useState("Added")
  const [note,setNote] = useState("Export to CSV")
  const [rows,setRows] = useState(["Fixed:Keyboard focus"])
  
  const groups=["Added","Changed","Fixed"]
  const md=groups.map(g=>{const matches=rows.filter(r=>r.startsWith(g+":"));return matches.length?"## "+g+"\n"+matches.map(r=>"- "+r.slice(g.length+1)).join("\n"):""}).filter(Boolean).join("\n\n")
  return <section className="w-full max-w-3xl mx-auto rounded-2xl border border-zinc-500/25 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 text-sm p-5 sm:p-7 space-y-5 shadow-sm [overflow-wrap:anywhere] [&_label]:block [&_label]:font-medium [&_input:not([type=checkbox])]:w-full [&_textarea]:w-full [&_select]:w-full [&_input]:accent-sky-500 [&_input]:rounded-lg [&_select]:rounded-lg [&_textarea]:rounded-lg [&_input]:border [&_select]:border [&_textarea]:border [&_input]:border-zinc-500/30 [&_textarea]:border-zinc-500/30 [&_select]:border-zinc-500/30 [&_input]:p-2 [&_select]:p-2 [&_textarea]:p-3 [&_textarea]:font-mono [&_input]:mt-2 [&_select]:mt-2 [&_textarea]:mt-2 [&_option]:text-black [&_option]:bg-white [&_button]:rounded-lg [&_button]:py-2 [&_button]:px-3 [&_button]:bg-zinc-100 dark:[&_button]:bg-zinc-800 [&_button:hover]:underline [&_button[aria-pressed=true]]:bg-sky-600 [&_button[aria-pressed=true]]:text-white [&_small]:text-zinc-500 dark:[&_small]:text-zinc-400 [&_pre]:whitespace-pre-wrap [&_pre]:text-xs [&_pre]:leading-6">
    <header className="flex items-center gap-3"><span className="h-5 w-1 rounded-full bg-sky-500"/><h2 className="text-xl font-semibold tracking-tight">Release Notes Composer</h2></header>
    <div className="grid gap-4 sm:grid-cols-2"><div className="min-w-0 rounded-xl border border-zinc-500/25 bg-zinc-500/5 p-4 space-y-3"><label>Release<input type="text" value={version} onChange={e=>setVersion(e.target.value)} /></label><label>Section<select value={kind} onChange={e=>setKind(e.target.value)}><option>Added</option><option>Changed</option><option>Fixed</option></select></label><label>Change<input type="text" value={note} onChange={e=>setNote(e.target.value)} /></label><div className="flex flex-wrap gap-3 items-center justify-between"><button disabled={!note.trim()} onClick={()=>{setRows([...rows,kind+":"+note]);setNote("")}}>Append</button><button onClick={()=>setRows(rows.slice(0,-1))}>Undo</button></div></div><div className="min-w-0 rounded-xl border border-zinc-500/25 bg-zinc-500/5 p-4 space-y-3"><pre># {version}{"\n\n"}{md}</pre></div></div>
  </section>
}
