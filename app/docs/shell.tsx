"use client"
import {useState, type ReactNode} from "react"
import {Logo} from "../brand"
import {guides} from "./guides"
import index from "@/content/docs/index.json"
import "./docs.css"

export function DocsShell({active, title, sections, children}: {active:string;title:string;sections:string[];children:ReactNode}) {
 const [query,setQuery]=useState("")
 const [open,setOpen]=useState(false)
 const q=query.trim().toLowerCase()
 const matches=index.filter(x=>!q||(x.name+" "+x.category).toLowerCase().includes(q))
 const nav=<>
  <label className="docs-search">Search documentation<input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search components…" /></label>
  <nav aria-label="Documentation">
   {!q&&<><h2>Getting started</h2>{guides.map(g=><a key={g.id} href={"/docs/guide/"+g.id} aria-current={active==="guide/"+g.id?"page":undefined}>{g.title}</a>)}</>}
   {[false,true].map(block=><div key={String(block)}>
    <h2>{block?"Blocks":"Components"}</h2>
    {[...new Set(matches.filter(x=>x.block===block).map(x=>x.category))].sort().map(category=><details key={category} open={q||matches.some(x=>x.block===block&&x.category===category&&x.id===active)?true:undefined}>
     <summary>{category}</summary>
     {matches.filter(x=>x.block===block&&x.category===category).sort((a,b)=>a.name.localeCompare(b.name)).map(x=><a key={x.id} href={"/docs/"+x.id} aria-current={active===x.id?"page":undefined}>{x.name}</a>)}
    </details>)}
   </div>)}
   {q&&!matches.length&&<p>No matching entries.</p>}
  </nav>
 </>
 return <div className="docs-app">
  <header className="docs-header"><Logo/><a href="/#components">Library</a><a href="/docs/guide/introduction" aria-current={active==="guide/velocity-mcp"?undefined:"page"}>Documentation</a><a href="/docs/guide/velocity-mcp" aria-current={active==="guide/velocity-mcp"?"page":undefined}>MCP</a></header>
  <div className="docs-layout">
   <aside className="docs-sidebar">{nav}</aside>
   <main className="docs-main">
    <button className="docs-mobile-toggle" type="button" aria-expanded={open} onClick={()=>setOpen(!open)}>Documentation navigation</button>
    {open&&<div className="docs-mobile-nav">{nav}</div>}
    <div className="docs-reading">
     <div className="docs-breadcrumb"><a href="/docs/guide/introduction">Docs</a><span>/</span>{title}</div>
     {children}
    </div>
   </main>
   <aside className="docs-toc"><nav aria-label="On this page"><h2>On this page</h2>{sections.map(s=><a key={s} href={"#"+anchor(s)}>{s}</a>)}</nav></aside>
  </div>
 </div>
}
export const anchor=(s:string)=>s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/-$/,"")
export function Heading({children}:{children:string}) {
 return <h2 id={anchor(children)}>{children}<a className="docs-anchor" href={"#"+anchor(children)} aria-label={"Link to "+children}>#</a></h2>
}
