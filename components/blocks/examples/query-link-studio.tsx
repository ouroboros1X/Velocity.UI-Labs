"use client"
import {useState} from "react"

export default function Demo(_props: {variant?:string} = {}) {
  const [url,setUrl] = useState("https://example.com/pricing")
  const [key,setKey] = useState("source")
  const [value,setValue] = useState("launch")
  const [params,setParams] = useState({"channel": "email"})
  
  let output=""
  try{const u=new URL(url);Object.entries(params).forEach(([k,v])=>u.searchParams.set(k,v));output=u.href}catch{output="Enter an absolute URL"}
  return <section className="w-full max-w-3xl mx-auto rounded-2xl border border-zinc-500/25 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 text-sm p-5 sm:p-7 space-y-5 shadow-sm [overflow-wrap:anywhere] [&_label]:block [&_label]:font-medium [&_input:not([type=checkbox])]:w-full [&_textarea]:w-full [&_select]:w-full [&_input]:accent-sky-500 [&_input]:rounded-lg [&_select]:rounded-lg [&_textarea]:rounded-lg [&_input]:border [&_select]:border [&_textarea]:border [&_input]:border-zinc-500/30 [&_textarea]:border-zinc-500/30 [&_select]:border-zinc-500/30 [&_input]:p-2 [&_select]:p-2 [&_textarea]:p-3 [&_textarea]:font-mono [&_input]:mt-2 [&_select]:mt-2 [&_textarea]:mt-2 [&_option]:text-black [&_option]:bg-white [&_button]:rounded-lg [&_button]:py-2 [&_button]:px-3 [&_button]:bg-zinc-100 dark:[&_button]:bg-zinc-800 [&_button:hover]:underline [&_button[aria-pressed=true]]:bg-sky-600 [&_button[aria-pressed=true]]:text-white [&_small]:text-zinc-500 dark:[&_small]:text-zinc-400 [&_pre]:whitespace-pre-wrap [&_pre]:text-xs [&_pre]:leading-6">
    <header className="flex items-center gap-3"><span className="h-5 w-1 rounded-full bg-sky-500"/><h2 className="text-xl font-semibold tracking-tight">Query Parameter Builder</h2></header>
    <label>Destination<input type="url" value={url} onChange={e=>setUrl(e.target.value)} /></label><div className="min-w-0 rounded-xl border border-zinc-500/25 bg-zinc-500/5 p-4 space-y-3">{Object.entries(params).map(([k,v])=><div key={k} className="flex justify-between items-center"><code>{k} = {v}</code><button onClick={()=>setParams(Object.fromEntries(Object.entries(params).filter(([x])=>x!==k)) as typeof params)}>Remove</button></div>)}<div className="grid gap-4 sm:grid-cols-2"><label>Parameter<input type="text" value={key} onChange={e=>setKey(e.target.value)} /></label><label>Value<input type="text" value={value} onChange={e=>setValue(e.target.value)} /></label></div><button disabled={!key} onClick={()=>setParams({...params,[key]:value})}>Add or update</button></div><pre>{output}</pre>
  </section>
}
