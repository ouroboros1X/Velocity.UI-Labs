"use client"
import {useState,useRef,useId,useEffect,type ReactNode,type CSSProperties} from "react"
import {Button} from "../src/button.js"

const box="grid gap-3 rounded-xl border bg-background p-4 text-foreground"
const input="rounded-md border px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-ring"
type Choice={label:string;options:string[];onChange?:(value:string)=>void}
type Group={label:string;options:string[];onChange?:(values:string[])=>void}
type Color={label:string;initial?:string;onChange?:(value:string)=>void}
function useChoices(initial:string[],change?:Group["onChange"]){
 const [values,set]=useState(initial)
 function toggle(value:string){const next=values.includes(value)?values.filter(v=>v!==value):[...values,value];set(next);change?.(next)}
 return {values,toggle}
}
export function CheckboxTiles({label,options,onChange}:Group){
 const {values,toggle}=useChoices([],onChange)
 return <fieldset className={box}><legend>{label}</legend>{options.map(value=><label key={value} className="flex cursor-pointer gap-2 rounded-md border p-3 has-checked:bg-muted"><input type="checkbox" checked={values.includes(value)} onChange={()=>toggle(value)}/>{value}</label>)}</fieldset>
}
export function ChoiceListBox({label,options,onChange}:Choice){
 return <label className={box}>{label}<select className={input} size={Math.max(2,Math.min(8,options.length))} onChange={e=>onChange?.(e.target.value)}>{options.map(item=><option className="rounded-md p-2" key={item}>{item}</option>)}</select></label>
}
export function SearchableList({label,options,onChange}:Group){
 const [filter,search]=useState("")
 const matches=options.filter(o=>o.toLowerCase().includes(filter.toLowerCase()))
 const {values,toggle}=useChoices([],onChange)
 return <section aria-label={label} className={box}><input className={input} type="search" aria-label={"Filter "+label} value={filter} onChange={e=>search(e.target.value)}/>{matches.map(item=><label key={item} className="flex gap-2 border-b py-2"><input type="checkbox" checked={values.includes(item)} onChange={()=>toggle(item)}/>{item}</label>)}<output>{values.length} selected</output></section>
}
export function ChoiceQuestion({label,options,onChange}:Choice){
 const name=useId()
 return <fieldset className={box}><legend>{label}</legend>{options.map(v=><label key={v} className="flex gap-2"><input type="radio" name={name} value={v} onChange={()=>onChange?.(v)}/>{v}</label>)}</fieldset>
}
export function RemovableTags({label,options,onChange}:Group){
 const {values,toggle}=useChoices(options,onChange)
 return <div role="group" aria-label={label} className="flex flex-wrap gap-2">{options.map(tag=><Button key={tag} variant={values.includes(tag)?"secondary":"outline"} onClick={()=>toggle(tag)} aria-label={(values.includes(tag)?"Remove ":"Restore ")+tag}>{tag} {values.includes(tag)?"×":"+"}</Button>)}</div>
}
export function TimeInput({label,initial,onChange}:{label:string;initial?:string;onChange?:(time:string)=>void}){
 return <label className={box}>{label}<input type="time" className={input} defaultValue={initial} onChange={e=>onChange?.(e.target.value)}/></label>
}
export function ColorArea({label,hue=180,onChange}:{label:string;hue?:number;onChange?:(saturation:number,brightness:number)=>void}){
 const [[s,b],set]=useState([50,75])
 function update(x:number,y:number){const next=[x,y].map(v=>Math.max(0,Math.min(100,Math.round(v))));set([next[0],next[1]]);onChange?.(next[0],next[1])}
 return <fieldset className={box}><legend>{label}</legend><div className="relative h-40 touch-none rounded-md" style={{background:`linear-gradient(transparent,black),linear-gradient(to right,white,hsl(${hue} 100% 50%))`}} onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);const r=e.currentTarget.getBoundingClientRect(); update(100*(e.clientX-r.left)/r.width,100*(r.bottom-e.clientY)/r.height)}} onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId)){const r=e.currentTarget.getBoundingClientRect(); update(100*(e.clientX-r.left)/r.width,100*(r.bottom-e.clientY)/r.height)}}}><span className="absolute size-4 -translate-1/2 rounded-full border-2 border-white shadow" style={{left:s+"%",bottom:b+"%"}}/></div>
 <input aria-label="Saturation" type="range" value={s} onChange={e=>update(+e.target.value,b)}/><input aria-label="Brightness" type="range" value={b} onChange={e=>update(s,+e.target.value)}/><output>{s}% · {b}%</output></fieldset>
}
export function HexColorField({label,initial="#168058",onChange}:Color){
 const [hex,set]=useState(initial),valid=/^#[A-Fa-f0-9]{6}$/.test(hex)
 return <label className={box}>{label}<span className="flex gap-3"><span className="size-9 rounded-md border" style={{background:valid?hex:undefined}}/><input className={input} aria-invalid={!valid} value={hex} onChange={e=>{set(e.target.value);if(/^#[A-Fa-f0-9]{6}$/.test(e.target.value))onChange?.(e.target.value)}}/></span>{!valid&&<span role="alert">Use # and six hexadecimal digits</span>}</label>
}
export function HueSlider({label,initial=0,onChange}:{label:string;initial?:number;onChange?:(hue:number)=>void}){
 const [h,set]=useState(initial)
 return <label className={box}>{label}<input type="range" min={0} max={359} value={h} className="h-4 w-full appearance-none rounded-full" style={{background:"linear-gradient(90deg,red,yellow,lime,cyan,blue,magenta,red)"}} onChange={e=>{set(+e.target.value);onChange?.(+e.target.value)}}/><output>{h}°</output></label>
}
export function SwatchPicker({label,options,onChange}:Choice){
 const [color,set]=useState(options[0])
 return <div aria-label={label} role="group" className="flex flex-wrap gap-2">{options.map(value=><button key={value} type="button" aria-label={value} aria-pressed={value===color} onClick={()=>{set(value);onChange?.(value)}} className="size-9 rounded-full border aria-pressed:ring-2 aria-pressed:ring-ring aria-pressed:ring-offset-2" style={{backgroundColor:value}}/>)}</div>
}
export function EmojiSearch({entries,onChange}:{entries:{symbol:string;name:string}[];onChange?:(symbol:string)=>void}){
 const [query,set]=useState(""),[choice,choose]=useState("")
 return <section className={box}><input className={input} type="search" aria-label="Search emoji" value={query} onChange={e=>set(e.target.value)}/><div className="flex flex-wrap">{entries.filter(e=>e.name.toLowerCase().includes(query.toLowerCase())).map(e=><Button key={e.name} aria-label={e.name} variant="ghost" onClick={()=>{choose(e.symbol);onChange?.(e.symbol)}}>{e.symbol}</Button>)}</div><output>{choice}</output></section>
}
export function ConsentForm({onSubmit,consent}:{onSubmit:(email:string)=>void;consent:string}){
 const [sent,set]=useState(false)
 return <form className={box} onSubmit={e=>{e.preventDefault();onSubmit(String(new FormData(e.currentTarget).get("email")));set(true)}}><label>Work email <input className={input} required type="email" name="email"/></label><label><input required type="checkbox"/> {consent}</label><Button>Submit</Button>{sent&&<output>Submitted</output>}</form>
}
export function FileDropZone({label,onChange,multiple=true}:{label:string;onChange?:(files:File[])=>void;multiple?:boolean}){
 const [files,set]=useState<File[]>([])
 function update(next:File[]){set(next);onChange?.(next)}
 function add(list:FileList|null){if(list?.length)update(multiple?[...files,...Array.from(list)]:[list[0]])}
 return <div className={box} onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();add(e.dataTransfer.files)}}><label className="grid gap-3 rounded-lg border border-dashed p-5">{label}<input type="file" multiple={multiple} onChange={e=>{add(e.target.files);e.target.value=""}}/></label>{files.map((file,i)=><div key={i}>{file.name} <Button variant="outline" aria-label={"Remove "+file.name} onClick={()=>update(files.filter((_,n)=>i!==n))}>Remove</Button></div>)}</div>
}
export function UploadQueue({upload}:{upload:(files:File[])=>Promise<void>}){
 const [files,set]=useState<File[]>([]),[state,status]=useState("Upload")
 return <div className={box}><FileDropZone label="Add files" onChange={list=>{set(list);status("Upload")}}/><Button disabled={!files.length||state==="Uploading"} onClick={async()=>{status("Uploading");try{await upload(files);status("Uploaded")}catch{status("Retry")}}}>{state}</Button><output>{files.reduce((sum,f)=>sum+f.size,0)} bytes</output></div>
}
export function TextToolbar({children}:{children:ReactNode}){
 const styles:Record<string,CSSProperties>={Bold:{fontWeight:700},Italic:{fontStyle:"italic"},Underline:{textDecoration:"underline"}}
 const {values,toggle}=useChoices([])
 return <div className={box}><div role="group" aria-label="Formatting" className="flex flex-wrap gap-2">{Object.keys(styles).map(key=><Button key={key} aria-pressed={values.includes(key)} variant={values.includes(key)?"default":"outline"} onClick={()=>toggle(key)}>{key}</Button>)}</div><div style={Object.assign({},...values.map(v=>styles[v]))}>{children}</div></div>
}
export function MarkdownPreview({text}:{text:string}){
 return <article className={box}>{text.split("\n").map((line,i)=>{
 const heading=line.match(/^#{1,3} /)?.[0]
 const Tag=heading?("h"+(heading.length-1)) as "h1"|"h2"|"h3":"p"
 return <Tag key={i} className={heading?"text-lg font-semibold":undefined}>{line.slice(heading?.length??0).split(/(\*\*.+?\*\*|\*[^*]+\*|`[^`]+`)/g).map((part,j)=>part.startsWith("**")?<strong key={j}>{part.slice(2,-2)}</strong>:part.startsWith("*")?<em key={j}>{part.slice(1,-1)}</em>:part.startsWith("`")?<code key={j}>{part.slice(1,-1)}</code>:part)}</Tag>
 })}</article>
}
export function MarkdownEditor({initial="",onChange}:{initial?:string;onChange?:(text:string)=>void}){
 const area=useRef<HTMLTextAreaElement>(null),[text,set]=useState(initial)
 function change(value:string){set(value);onChange?.(value)}
 function wrap(token:string){const el=area.current!;const {selectionStart:a,selectionEnd:b}=el;change(text.slice(0,a)+token+text.slice(a,b)+token+text.slice(b));requestAnimationFrame(()=>{el.focus();el.setSelectionRange(a+token.length,b+token.length)})}
 return <div className={box}><div className="flex gap-2"><Button onClick={()=>wrap("**")}>Bold</Button><Button onClick={()=>wrap("*")}>Italic</Button></div><textarea className={input} aria-label="Markdown" ref={area} value={text} onChange={e=>change(e.target.value)}/><MarkdownPreview text={text}/></div>
}
export function ProgressSteps({steps,onChange}:{steps:string[];onChange?:(index:number)=>void}){
 const [index,set]=useState(0)
 function move(next:number){set(next);onChange?.(next)}
 return <section className={box}><ol className="flex flex-wrap gap-4">{steps.map((s,i)=><li key={i} aria-current={i===index?"step":undefined} className="aria-[current=step]:font-bold">{i<index?"✓ ":""}{s}</li>)}</ol><div className="flex gap-2"><Button disabled={!index} onClick={()=>move(index-1)}>Back</Button><Button disabled={index>=steps.length-1} onClick={()=>move(index+1)}>Next</Button></div></section>
}
export function ExternalLink({href,children}:{href:string;children:ReactNode}){
 return <a className="inline-flex gap-1 underline underline-offset-4" target="_blank" rel="noopener noreferrer" href={href}>{children} <span aria-hidden="true">↗</span><span className="sr-only">opens in new tab</span></a>
}
export function SectionNavigator({links}:{links:{id:string;title:string}[]}){
 const [current,set]=useState("")
 useEffect(()=>{const observer=new IntersectionObserver(entries=>{for(const row of entries)if(row.isIntersecting)set(row.target.id)},{rootMargin:"0px 0px -55% 0px"});links.forEach(link=>{const el=document.getElementById(link.id);if(el)observer.observe(el)});return()=>observer.disconnect()},[links])
 return <nav aria-label="Contents" className="sticky top-2 z-10 flex flex-wrap gap-3 rounded-lg border bg-background p-3">{links.map(link=><a key={link.id} href={"#"+link.id} aria-current={link.id===current?"location":undefined} className="aria-[current=location]:underline">{link.title}</a>)}</nav>
}
export function CompactNavbar({brand,links}:{brand:string;links:{href:string;label:string}[]}){
 const [open,set]=useState(false)
 return <nav aria-label={brand} className={box}><div className="flex items-center justify-between"><strong>{brand}</strong><Button aria-expanded={open} onClick={()=>set(!open)}>Products</Button></div>{open&&links.map(link=><a key={link.href} href={link.href}>{link.label}</a>)}</nav>
}
export function ReleaseTimeline({events}:{events:{date:string;title:string;note:string}[]}){
 return <ol className="grid gap-3 border-l pl-4">{events.map((event,i)=><li key={i}><details><summary className="cursor-pointer"><time>{event.date}</time> · {event.title}</summary><p>{event.note}</p></details></li>)}</ol>
}
export function NeighborhoodMap({points}:{points:{x:number;y:number;name:string;detail:string}[]}){
 const [active,set]=useState(points[0])
 return <div className={box}><div className="relative h-56 overflow-hidden rounded-lg bg-muted" style={{backgroundImage:"repeating-linear-gradient(35deg,transparent 0 40px,var(--vui-border) 40px 44px),repeating-linear-gradient(-50deg,transparent 0 56px,var(--vui-border) 56px 60px)"}}>{points.map(pt=><button type="button" key={pt.name} className="absolute -translate-1/2 rounded-full bg-primary px-2 py-1 text-xs text-primary-foreground" aria-pressed={active===pt} style={{left:pt.x+"%",top:pt.y+"%"}} onClick={()=>set(pt)}>{pt.name}</button>)}</div><output>{active?.detail}</output></div>
}
export function TextSpecimen({title,lead,children}:{title:string;lead?:string;children:ReactNode}){
 return <article className="grid max-w-prose gap-4 leading-relaxed"><h2 className="text-3xl font-semibold tracking-tight">{title}</h2>{lead&&<p className="text-lg text-muted-foreground">{lead}</p>}<div className="space-y-3 [&_blockquote]:border-l-2 [&_blockquote]:pl-4 [&_blockquote]:italic [&_code]:font-mono">{children}</div></article>
}
export function CopyableCode({code,filename}:{code:string;filename:string}){
 const [label,set]=useState("Copy")
 return <figure className={box}><figcaption className="flex items-center justify-between">{filename}<Button variant="outline" onClick={async()=>{try{await navigator.clipboard.writeText(code);set("Copied")}catch{set("Copy failed")}}}>{label}</Button></figcaption><pre className="overflow-auto"><code>{code}</code></pre></figure>
}
export function CodeTabs({files}:{files:{name:string;code:string}[]}){
 const [active,set]=useState(0)
 return <div className={box}><div className="flex flex-wrap gap-2">{files.map((file,i)=><Button variant="outline" aria-pressed={i===active} key={file.name} onClick={()=>set(i)}>{file.name}</Button>)}</div>{files[active]&&<CopyableCode key={active} code={files[active].code} filename={files[active].name}/>}</div>
}
