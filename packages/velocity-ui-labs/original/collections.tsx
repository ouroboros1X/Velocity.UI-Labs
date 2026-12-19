"use client"
import { useEffect, useId, useRef, useState, type ReactNode } from "react"
import type {DateRange} from "react-day-picker"
import {Button} from "../src/button.js"
import {Calendar} from "../src/calendar.js"
import {Tabs,TabsList,TabsTrigger,TabsContent} from "../src/tabs.js"
import {TooltipProvider,Tooltip,TooltipTrigger,TooltipContent} from "../src/tooltip.js"
import {Dialog,DialogTrigger,DialogContent,DialogTitle,DialogDescription} from "../src/dialog.js"
import {cn} from "../src/utils.js"
import {DataGrid, type DataGridColumn} from "./controls.js"
import {ToastStack} from "./workflows.js"

type Item = {id:string; title:string; content:ReactNode; image?:string}
type Items = {items:Item[]; label:string}
type Links = {links:{label:string; href:string}[]; label:string}
const outline="rounded-lg border bg-background p-4 text-foreground"
const focus="rounded-md px-3 py-2 hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
export function RangeCalendar({label,defaultRange,onRangeChange}:{label:string;defaultRange?:DateRange;onRangeChange?:(range:DateRange|undefined)=>void}){
 const [range,set]=useState(defaultRange)
 return <Calendar mode="range" aria-label={label} selected={range} defaultMonth={defaultRange?.from} onSelect={value=>{set(value);onRangeChange?.(value)}}/>
}
export function FilterableDataTable<T>({rows,columns,getRowId,searchText,label,pageSize=10}:{rows:T[];columns:DataGridColumn<T>[];getRowId:(row:T)=>string;searchText:(row:T)=>string;label:string;pageSize?:number}){
 const [query,search]=useState(""),[page,go]=useState(0),[selected,select]=useState<string[]>([]),[hidden,hide]=useState<string[]>([])
 const filtered=rows.filter(row=>searchText(row).toLowerCase().includes(query.toLowerCase()))
 const size=Math.max(1,Math.floor(pageSize)),last=Math.max(0,Math.ceil(filtered.length/size)-1),current=Math.min(page,last)
 return <section className="grid gap-3"><input type="search" aria-label={"Filter "+label} className="rounded-md border px-3 py-2" value={query} onChange={e=>{search(e.target.value);go(0)}}/>
 <details><summary>Columns</summary>{columns.map(c=><label key={c.id} className="mr-3"><input type="checkbox" disabled={!hidden.includes(c.id)&&columns.length===hidden.length+1} checked={!hidden.includes(c.id)} onChange={e=>hide(e.target.checked?hidden.filter(x=>x!==c.id):[...hidden,c.id])}/>{c.header}</label>)}</details>
 <DataGrid label={label} rows={filtered.slice(current*size,(current+1)*size)} columns={columns.filter(c=>!hidden.includes(c.id))} getRowId={getRowId} selectable selectedIds={selected} onSelectionChange={select}/>
 <div className="flex flex-wrap items-center gap-2"><span role="status">{selected.length} selected · {filtered.length} results</span><Button disabled={!current} onClick={()=>go(current-1)}>Previous</Button><Button disabled={current>=last} onClick={()=>go(current+1)}>Next</Button></div></section>
}
export function SlidingTabs({items,label}:Items){
 return <Tabs defaultValue={items[0]?.id}><TabsList aria-label={label}>{items.map(item=><TabsTrigger key={item.id} value={item.id}>{item.title}</TabsTrigger>)}</TabsList>{items.map(item=><TabsContent className={cn(outline,"motion-safe:animate-[vui-reveal_200ms_ease-out]")} key={item.id} value={item.id}>{item.content}</TabsContent>)}</Tabs>
}
export function AvatarTooltips({items,label}:Items){
 return <TooltipProvider><div role="group" aria-label={label} className="flex -space-x-2">{items.map(item=><Tooltip key={item.id}><TooltipTrigger aria-label={item.title} className="relative grid size-11 place-items-center rounded-full border-2 border-background bg-muted hover:z-10 focus-visible:z-10 motion-safe:transition-transform motion-safe:hover:-translate-y-1">{item.image?<img className="size-full rounded-full object-cover" src={item.image} alt=""/>:item.title.slice(0,1)}</TooltipTrigger><TooltipContent><strong>{item.title}</strong><div>{item.content}</div></TooltipContent></Tooltip>)}</div></TooltipProvider>
}
export function TooltipCard({title,children,trigger}:{title:string;children:ReactNode;trigger:string}){
 return <TooltipProvider><Tooltip><TooltipTrigger className={focus}>{trigger}</TooltipTrigger><TooltipContent className="max-w-xs p-3"><strong>{title}</strong><div>{children}</div></TooltipContent></Tooltip></TooltipProvider>
}
export function AnimatedModal({title,description,children,trigger}:{title:string;description:string;children:ReactNode;trigger:string}){
 return <Dialog><DialogTrigger asChild><Button>{trigger}</Button></DialogTrigger><DialogContent className="bg-background text-foreground motion-safe:animate-[vui-modal_180ms_ease-out] motion-reduce:animate-none"><DialogTitle>{title}</DialogTitle><DialogDescription>{description}</DialogDescription>{children}</DialogContent></Dialog>
}
export function ExpandableCards({items,label}:Items){
 return <section aria-label={label} className="grid gap-3 sm:grid-cols-2">{items.map(item=><details key={item.id} className={outline}><summary className="cursor-pointer font-medium">{item.image&&<img src={item.image} alt="" className="mb-2 aspect-video w-full rounded-lg object-cover"/>}{item.title}</summary><div className="pt-3">{item.content}</div></details>)}</section>
}
export function SlideCarousel({items,label,loop=false}:Items & {loop?:boolean}){
 const [step,set]=useState(0)
 const current=Math.min(step,items.length-1)
 if(!items.length)return null
 const item=items[current]
 const move=(delta:number)=>set(loop?(current+delta+items.length)%items.length:Math.min(items.length-1,Math.max(0,current+delta)))
 return <section aria-label={label} aria-roledescription="carousel" tabIndex={0} className={outline} onKeyDown={e=>{if(e.key==="ArrowRight")move(1);if(e.key==="ArrowLeft")move(-1)}}>
 <div key={item.id} aria-live="polite" className="min-h-24 motion-safe:animate-[vui-reveal_200ms_ease-out]">{item.image&&<img src={item.image} alt="" className="max-h-64 w-full object-cover"/>}<h3>{item.title}</h3>{item.content}</div>
 <div className="flex items-center gap-3"><Button disabled={!loop&&current===0} onClick={()=>move(-1)}>Previous slide</Button>{current+1} / {items.length}<Button disabled={!loop&&current===items.length-1} onClick={()=>move(1)}>Next slide</Button></div></section>
}
export function StoryRail({items,label}:Items){
 const rail=useRef<HTMLDivElement>(null)
 return <section aria-label={label}><div className="mb-2 flex gap-2">{[-1,1].map(direction=><Button key={direction} variant="outline" onClick={()=>rail.current?.scrollBy({left:direction*260,behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"})}>{direction===1?"Forward":"Back"}</Button>)}</div><div ref={rail} className="flex snap-x gap-3 overflow-auto">{items.map(item=><Dialog key={item.id}><DialogTrigger className="min-h-44 min-w-60 snap-start rounded-xl border bg-muted p-3">{item.image&&<img src={item.image} className="aspect-video w-60 object-cover" alt=""/>}{item.title}</DialogTrigger><DialogContent><DialogTitle>{item.title}</DialogTitle><DialogDescription>{label}</DialogDescription>{item.content}</DialogContent></Dialog>)}</div></section>
}
export function AsyncActionButton({action,children,disabled}:{action:()=>Promise<void>;children:ReactNode;disabled?:boolean}){
 const [state,set]=useState<"idle"|"pending"|"success"|"error">("idle")
 return <Button type="button" disabled={disabled||state==="pending"} aria-live="polite" onClick={async()=>{set("pending");try{await action();set("success")}catch{set("error")}}}>{state==="idle"?children:state==="success"?"Done":state==="pending"?"Working…":"Retry"}</Button>
}
export function ButtonPalette({actions}:{actions:{id:string;label:string;style?:"solid"|"outline"|"soft"|"rounded";onClick:()=>void;disabled?:boolean}[]}){
 return <div className="flex flex-wrap gap-2">{actions.map(a=><Button key={a.id} type="button" variant={a.style==="soft"?"secondary":a.style==="outline"?"outline":"default"} className={a.style==="rounded"?"rounded-full":undefined} onClick={a.onClick} disabled={a.disabled}>{a.label}</Button>)}</div>
}
export function RegistrationForm({onRegister}:{onRegister:(data:{name:string;email:string;password:string})=>Promise<void>}){
 const [busy,set]=useState(false),[message,show]=useState("")
 return <form aria-label="Registration" className={cn(outline,"grid gap-3")} onSubmit={async e=>{e.preventDefault();const data=new FormData(e.currentTarget);set(true);show("");try{await onRegister({name:String(data.get("name")),email:String(data.get("email")),password:String(data.get("password"))});show("Registration submitted")}catch{show("Registration failed")}finally{set(false)}}}>
 {["name","email","password"].map(name=><label className="grid gap-1 capitalize" key={name}>{name}<input required name={name} autoComplete={name==="password"?"new-password":name} minLength={name==="password"?8:1} type={name==="name"?"text":name} className="rounded-md border p-2"/></label>)}<Button disabled={busy}>Create account</Button><output>{message}</output></form>
}
export function OrbitLoader({label="Loading"}:{label?:string}){
 return <span role="status" aria-label={label} className="inline-block size-9 rounded-full border-2 border-muted border-t-foreground motion-safe:animate-spin"><span className="block size-2 rounded-full bg-foreground"/></span>
}
export function ToastAction({label,message,duration=5000}:{label:string;message:string;duration?:number}){
 const [count,show]=useState(0)
 return <div className="grid gap-3"><Button onClick={()=>show(count+1)}>{label}</Button>{count>0&&<ToastStack key={count} initialToasts={[{id:String(count),title:message,duration}]} />}</div>
}
export function DropdownNavbar({groups,label}:{groups:({title:string}&Pick<Links,"links">)[];label:string}){
 const [active,set]=useState(-1)
 return <nav aria-label={label} className="flex flex-wrap gap-2" onKeyDown={e=>{if(e.key==="Escape")set(-1)}} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))set(-1)}}>{groups.map((group,i)=><div className="relative" key={group.title}><button type="button" aria-expanded={active===i} onClick={()=>set(i===active?-1:i)} className={focus}>{group.title}</button>{active===i&&<div className={cn(outline,"absolute left-0 top-full z-10 grid min-w-40")}>{group.links.map(link=><a className={focus} key={link.href} href={link.href}>{link.label}</a>)}</div>}</div>)}</nav>
}
function useScroll(){
 const [state,set]=useState({compact:false,hidden:false})
 useEffect(()=>{let last=window.scrollY;function update(){const y=window.scrollY;set({compact:y>48,hidden:y>80&&y>last});last=y}window.addEventListener("scroll",update,{passive:true});return()=>window.removeEventListener("scroll",update)},[])
 return state
}
function LinksList({links}:Pick<Links,"links">){return <>{links.map(link=><a className={focus} href={link.href} key={link.href}>{link.label}</a>)}</>}
export function FloatingNavbar({links,label}:Links){
 const {hidden}=useScroll()
 return <nav aria-label={label} className={cn("fixed left-1/2 top-3 z-40 flex max-w-[95vw] -translate-x-1/2 overflow-auto rounded-full border bg-background px-2 shadow-sm focus-within:translate-y-0 motion-safe:transition-transform",hidden&&"-translate-y-[150%]")}><LinksList links={links}/></nav>
}
export function ResizableNavbar({links,label}:Links){
 const {compact}=useScroll()
 const [open,set]=useState(false)
 return <nav aria-label={label} className={cn("sticky top-0 z-30 mx-auto bg-background motion-safe:transition-all",compact?"max-w-2xl rounded-xl border p-1":"max-w-6xl p-4")}><Button className="sm:hidden" aria-expanded={open} onClick={()=>set(!open)}>Menu</Button><div className={cn("flex-wrap sm:flex",open?"grid":"hidden")}><LinksList links={links}/></div></nav>
}
export function CollapsibleNavigation({links,label}:Links){
 const [open,set]=useState(true)
 const id=useId()
 return <aside className={cn(outline,open?"w-60":"w-fit")}><Button aria-expanded={open} aria-controls={id} variant="ghost" onClick={()=>set(!open)}>{open?"Collapse":"Expand"}</Button><nav aria-label={label} id={id} hidden={!open} className="grid"><LinksList links={links}/></nav></aside>
}
