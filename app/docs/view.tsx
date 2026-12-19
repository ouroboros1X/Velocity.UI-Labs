"use client"
import {useState, lazy, Suspense} from "react"
import {CodePanel,CopyButton} from "../code-panel"
import {DocsShell,Heading} from "./shell"
import type {DocFamily} from "./types"
import index from "@/content/docs/index.json"
import {useEffect} from "react"
const PackedExample=lazy(()=>import("./packed-examples").then(m=>({default:({id}:{id:string})=>m.packedExamples[id]?.()})))
function SourceViewer({files}:{files:{path:string;url:string}[]}) {
 const [file,setFile]=useState(0)
 const [code,setCode]=useState("")
 const [failed,setFailed]=useState(false)
 const [open,setOpen]=useState(false)
 useEffect(()=>{
  if(!open)return
  const controller=new AbortController()
  setCode("");setFailed(false)
  fetch(files[file].url,{signal:controller.signal}).then(r=>{if(!r.ok)throw Error();return r.text()})
   .then(setCode).catch(()=>{if(!controller.signal.aborted)setFailed(true)})
  return ()=>controller.abort()
 },[files,file,open])
 return <details className="docs-source-viewer" onToggle={e=>setOpen(e.currentTarget.open)}>
  <summary>Read source files</summary>
  <label>Source file <select value={file} onChange={e=>setFile(+e.target.value)}>{files.map((f,i)=><option key={f.path} value={i}>{f.path}</option>)}</select></label>
  <CodePanel code={code} failed={failed} language={files[file].path.endsWith(".css")?"CSS":"TSX"}/>
 </details>
}
export function DocPage({doc,selected}:{doc:DocFamily;selected:string}) {
 const v=doc.variants.find(x=>x.id===selected)??doc.variants[0]
 const [option,setOption]=useState(0)
 const [preview,setPreview]=useState(true)
 const [packed,setPacked]=useState(!!v.packageInfo)
 const sections=v.external?["Overview","Source"]:["Overview","Live preview","Installation","Usage","API reference","Examples and behavior","Accessibility and layout","Source"]
 const command=v.install
 const familyIndex=index.findIndex(x=>x.id===doc.id)
 const next=index[familyIndex+1]
 const previous=index[familyIndex-1]
 const related=index.filter(x=>x.category===doc.category&&x.block===doc.block&&x.id!==doc.id).slice(0,3)
 const usage=v.usage?.replace(/variant=\{"[^"]*"\}/,'variant={'+JSON.stringify(v.options[option]??v.options[0])+'}')
 return <DocsShell active={doc.id} title={doc.category+" / "+doc.name} sections={sections}>
  <p className="docs-kicker">{doc.block?"Block":"Component"} · {doc.category}</p>
  <h1>{doc.name}</h1>
  <p className="docs-intro">{v.packageInfo?.purpose??v.description??(v.external?"A reference to an externally hosted example.":doc.name+" — "+(v.elements.length?"an example composed with "+v.elements.slice(0,4).join(", ")+".":"a local source example."))}</p>
  <div className="docs-actions"><a href={"/"+v.route}>Open library detail →</a></div>
  <section><Heading>Overview</Heading>
   {v.packageInfo?.guidance.map(g=><p key={g}>{g}</p>)}
   {v.external?<p>This entry links to an external example. No local implementation or installable source is available here.</p>:<>
    <p>The copied example starts at <code>{v.source}</code>.{v.elements.length>0&&<> Its rendered structure includes <code>{v.elements.slice(0,8).join(", ")}</code>.</>}</p>
    {v.sampleText.length>0&&<p>Example content includes {v.sampleText.slice(0,4).map((t,i)=><span key={t}>{i?", ":""}“{t}”</span>)}.</p>}
    {doc.block&&<p>This block uses demonstration content. Connect actions to your own navigation, data and services.</p>}
   </>}
  </section>
  {doc.block&&!v.external&&v.parts.length>0&&<section className="docs-composition">
   <h2>Block composition</h2>
   <ul>{v.parts.map(p=><li key={p.file}><strong>{p.names.join(", ")}</strong> <code>{p.file}</code></li>)}</ul>
  </section>}
  {v.external?<section><Heading>Source</Heading>{v.url&&<a href={v.url} target="_blank" rel="noreferrer">Visit original example ↗</a>}</section>:<>
   <section><Heading>Live preview</Heading>
    {doc.variants.length>1&&<div className="docs-variants">{doc.variants.map(x=><a key={x.id} href={"/docs/"+x.id} aria-current={x.id===v.id?"page":undefined}>{x.label}</a>)}</div>}
    {v.options.length>0&&<label className="docs-option">Variant <select value={option} onChange={e=>setOption(+e.target.value)}>{v.options.map((x,i)=><option key={x} value={i}>{x}</option>)}</select></label>}
    <button type="button" className="docs-action" onClick={()=>setPreview(!preview)}>{preview?"Hide preview":"Show preview"}</button>
    {v.packageInfo&&<button className="docs-action" type="button" aria-pressed={packed} onClick={()=>setPacked(!packed)}>{packed?"Show catalog example":"Show package example"}</button>}
    {preview&&(packed&&v.packageInfo?<div className="docs-packed"><Suspense fallback={<p>Loading example…</p>}><PackedExample id={v.id}/></Suspense></div>:<iframe key={v.id+option} className="docs-preview" title={doc.name+" live example"} src={"/demo?item="+encodeURIComponent(v.id)+"&choice="+option} loading="lazy"/>)}
   </section>
   <section><Heading>Installation</Heading>
    {v.packageInfo?<><p>The {v.packageInfo.version} candidate is available as a local tarball. The npm install command becomes available after publication.</p>
     <CodePanel code={"npm install ./velocity-ui-labs-"+v.packageInfo.version+".tgz"} language="Shell"/>
     <p>Process Tailwind CSS 4 and import the package stylesheet after Tailwind. Add <code>velocity-ui-labs</code> to the document element.</p>
     <CodePanel code={'@import "tailwindcss";\n@import "velocity-ui-labs/styles.css";'} language="CSS"/>
    </>:<><p>Copy these files into the same paths in a React and TypeScript project. Configure <code>@/</code> to resolve to its root. See <a href="/docs/guide/installation">copy-paste setup</a> for styles and configuration.</p>
    {command&&<><CodePanel code={command} language="Shell"/></>}</>}
    <p>For the project’s shared Tailwind and theme setup, see the <a href="/docs/guide/styling">styling guide</a>.</p>
    {v.dependencies.includes("@heroui/react")&&<p>Import <code>@heroui/styles</code> after Tailwind in the global stylesheet. Use version 3.2.9 for both HeroUI packages.</p>}
    {!v.packageInfo&&<ul className="docs-files">{v.files.map(f=><li key={f.path}><a href={f.url} download={f.path.split("/").pop()}>{f.path}</a></li>)}</ul>}
   </section>
   <section><Heading>Usage</Heading><p>Render the example from a client component.</p>
    {(v.packageInfo?.usage||usage)&&<CodePanel code={v.packageInfo?.usage||usage||""}/>}
   </section>
   <section><Heading>API reference</Heading>
    {v.interfaces.length?v.interfaces.map(f=><div className="docs-api" key={f.file}><p><code>{f.file}</code></p>
     {f.exports.map(e=><details key={e.name}><summary>{e.name} <small>{e.kind}</small></summary>
      {e.fields&&e.fields.length>0&&<div className="docs-table"><table><thead><tr><th>Prop</th><th>Type</th><th>Required</th><th>Default</th></tr></thead><tbody>{e.fields.map(p=><tr key={p.name}><td>{p.name}</td><td>{p.type}</td><td>{p.required===null?"See signature":p.required?"Yes":"No"}</td><td>{p.default}</td></tr>)}</tbody></table></div>}
      <CodePanel code={e.signature}/>
     </details>)}
    </div>):<p>The example exposes no locally declared public interface in its entry file. Refer to the source for its imported primitives.</p>}
    <p>Signatures above are taken from the copied source. Inherited types are defined by the imported library. Defaults shown in signatures belong to the component.</p>
   </section>
   <section><Heading>Examples and behavior</Heading>
    {v.attributes.length>0?<><p>The preview uses these source attributes. Values may be expressions evaluated in the example.</p><pre className="docs-facts">{v.attributes.join("\n")}</pre></>:<p>The example uses the component structure shown above. Edit the copied source to change its content.</p>}
    {v.events.length>0&&<details><summary>Event handlers in the source</summary><pre className="docs-facts">{v.events.join("\n")}</pre></details>}
    {v.sourceFacts.length>0&&<details><summary>Implementation mechanisms</summary>
     <ul>{v.sourceFacts.map(f=><li key={f.file}><code>{f.file}</code> — {f.facts.join(", ")}</li>)}</ul>
    </details>}
    {v.options.length>0&&<p>Implemented variant values are {v.options.join(", ")}.</p>}
   </section>
   <section><Heading>Accessibility and layout</Heading>
    {v.responsive.length>0&&<p>The source includes responsive utilities such as <code>{v.responsive.slice(0,6).join(", ")}</code>. Their breakpoints depend on the configured Tailwind theme.</p>}
    {v.attributes.some(a=>a.includes("aria-label"))&&<p>Preserve the accessible names supplied in the example, including <code>{v.attributes.find(a=>a.includes("aria-label"))}</code>.</p>}
    <p>Verify focus order and accessible names in the context where you embed {doc.name}. Test the available controls at narrow widths and with zoom.</p>
    {v.tokens.length>0&&<p>Source styles reference <code>{v.tokens.slice(0,6).join(", ")}</code>. Define these tokens in your theme.</p>}
    <p>For missing styles, check the <a href="/docs/guide/styling">theme setup</a>.</p>
   </section>
   <section><Heading>Source</Heading>
    {v.url&&<p><a href={v.url} target="_blank" rel="noreferrer">Reference documentation ↗</a></p>}
    <SourceViewer key={v.id} files={v.files}/>
    {v.files.map(f=><p key={f.path}><a href={f.url}>{f.path}</a></p>)}
    <p>Retain source comments and applicable license notices when copying.</p>
   </section>
  </>}
  {related.length>0&&<div className="docs-next"><h2>Related</h2>{related.map(x=><a key={x.id} href={"/docs/"+x.id}>{x.name} →</a>)}</div>}
  <div className="docs-next">{previous&&<a href={"/docs/"+previous.id}>← {previous.name}</a>}{next&&<a href={"/docs/"+next.id}>{next.name} →</a>}</div>
 </DocsShell>
}
