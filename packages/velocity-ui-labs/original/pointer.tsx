"use client"
import {useState,type ReactNode,type PointerEvent} from "react"

type Surface={children:ReactNode;className?:string}
function usePointer(){
 const [point,set]=useState({x:50,y:50,active:false})
 function move(event:PointerEvent<HTMLElement>){
  const box=event.currentTarget.getBoundingClientRect()
  if(event.pointerType==="touch"||matchMedia("(prefers-reduced-motion: reduce)").matches)return
  set({x:100*(event.clientX-box.left)/box.width,y:100*(event.clientY-box.top)/box.height,active:true})
 }
 return {point,set,events:{onPointerMove:move,onPointerLeave:()=>set({x:50,y:50,active:false})}}
}
export function PerspectiveCard({children,className="",depth=20}:Surface&{depth?:number}){
 const {point:{x,y},events}=usePointer()
 return <div {...events} className={"rounded-xl border bg-background p-6 [transform-style:preserve-3d] motion-safe:transition-transform "+className} style={{transform:`perspective(720px) rotateX(${(50-y)/5}deg) rotateY(${(x-50)/5}deg)`}}><div style={{transform:`translateZ(${depth}px)`}}>{children}</div></div>
}
export function WobblePanel({children,className=""}:Surface){
 const {point:{x,y},events}=usePointer()
 return <article {...events} style={{transform:`translate(${(x-50)/5}px,${(y-50)/5}px) rotate(${(x-50)/20}deg)`}} className={"rounded-xl border bg-muted p-6 motion-safe:transition-transform "+className}><div style={{transform:`translate(${(50-x)/9}px,${(50-y)/9}px)`}}>{children}</div></article>
}
export function HolographicPass({children,className=""}:Surface){
 const {point:{x},events,set}=usePointer()
 return <div className="grid max-w-xs gap-3"><div {...events} className={"rounded-xl border bg-slate-900 p-6 text-white "+className} style={{backgroundImage:"linear-gradient(110deg,transparent 25%,#06b6d455,#a78bfa88,#fb718555,transparent 75%)",backgroundSize:"250% 100%",backgroundPosition:x+"% 50%",transform:`perspective(650px) rotateY(${(x-50)/5}deg)`}}>{children}</div>
 <input aria-label="Reflection angle" type="range" value={Math.round(x)} onChange={e=>set({x:e.target.valueAsNumber,y:50,active:true})}/></div>
}
