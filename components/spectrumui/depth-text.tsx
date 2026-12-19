"use client"
import * as React from "react"
export interface DepthTextProps extends React.HTMLAttributes<HTMLSpanElement>{text:string;depth?:number;color?:string;accentColor?:string}
export function DepthText({text,depth=12,color="#151827",accentColor="#a78bfa",className="",...props}:DepthTextProps){
 const [tilt,setTilt]=React.useState({x:0,y:0})
 return <span {...props} className={`relative inline-block ${className}`} onPointerMove={e=>{if(e.pointerType==="touch")return;const r=e.currentTarget.getBoundingClientRect();setTilt({x:(e.clientX-r.left-r.width/2)/r.width,y:(e.clientY-r.top-r.height/2)/r.height})}} onPointerLeave={()=>setTilt({x:0,y:0})}>
 <span aria-label={text} className="relative inline-block" style={{transform:`perspective(700px) rotateY(${tilt.x*10}deg) rotateX(${-tilt.y*10}deg)`,transformStyle:"preserve-3d",transition:"transform 180ms ease-out"}}>
 {Array.from({length:Math.max(1,Math.min(32,depth))},(_,i)=><span key={i} aria-hidden className="pointer-events-none absolute inset-0 select-none" style={{transform:`translate3d(${tilt.x*(i+1)*-.3}px,${tilt.y*(i+1)*-.3}px,${-i-1}px)`,color:i===depth-1?accentColor:color,opacity:.35+i/Math.max(1,depth)*.55}}>{text}</span>)}
 <span className="relative" style={{transform:"translateZ(2px)",textShadow:`0 2px 0 ${color},0 5px 18px ${accentColor}66`}}>{text}</span>
 </span></span>
}
