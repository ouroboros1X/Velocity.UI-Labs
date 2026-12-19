"use client"
import * as React from "react"
export interface DitherVeilProps { src:string; alt:string; cellSize?:number; revealRadius?:number; className?:string }
/** Reveal full color through a pointer controlled pixel mask. */
export function DitherVeil({src,alt,cellSize=8,revealRadius=90,className=""}:DitherVeilProps){
 const [point,setPoint]=React.useState<{x:number;y:number}|null>(null)
 const size=Math.max(2,cellSize), radius=Math.max(8,revealRadius)
 const mask=point ? `radial-gradient(circle ${radius}px at ${point.x}px ${point.y}px, transparent 0%, black 100%)` : "none"
 return <div className={`relative overflow-hidden ${className}`} onPointerMove={e=>{if(e.pointerType==="touch")return;const r=e.currentTarget.getBoundingClientRect();setPoint({x:e.clientX-r.left,y:e.clientY-r.top})}} onPointerLeave={()=>setPoint(null)}>
 <img src={src} alt={alt} className="block h-full w-full object-cover"/>
 <img src={src} alt="" aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full object-cover grayscale contrast-150" style={{imageRendering:"pixelated",maskImage:mask,WebkitMaskImage:mask,maskSize:`${size}px ${size}px`}}/>
 </div>
}
