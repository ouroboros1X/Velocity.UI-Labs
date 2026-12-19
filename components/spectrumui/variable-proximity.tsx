"use client"
import * as React from "react"
export interface VariableProximityProps extends React.HTMLAttributes<HTMLSpanElement>{text:string;radius?:number;maxScale?:number;maxRise?:number;accentColor?:string;weightRange?:readonly [number,number]}
export function VariableProximity({text,radius=120,maxScale=1.22,maxRise=7,accentColor="#f97316",weightRange=[400,800],className="",...props}:VariableProximityProps){
 const refs=React.useRef<HTMLSpanElement[]>([])
 const clear=()=>refs.current.forEach(n=>{n.style.setProperty("--near","0")})
 return <span {...props} role="img" aria-label={text} className={`inline-block ${className}`} onPointerMove={e=>{if(e.pointerType==="touch")return;refs.current.forEach(n=>{const r=n.getBoundingClientRect(),d=Math.hypot(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2);n.style.setProperty("--near",String(Math.max(0,1-d/Math.max(1,radius))))})}} onPointerLeave={clear}>{Array.from(text).map((c,i)=><span key={i} ref={n=>{if(n)refs.current[i]=n}} aria-hidden style={{display:"inline-block",whiteSpace:c===" "?"pre":"normal",fontWeight:`calc(${weightRange[0]} + var(--near,0) * ${weightRange[1]-weightRange[0]})`,transform:`translateY(calc(var(--near,0) * -${maxRise}px)) scale(calc(1 + var(--near,0) * ${maxScale-1}))`,color:`color-mix(in srgb,currentColor calc(100% - var(--near,0) * 40%),${accentColor} calc(var(--near,0) * 40%))`,transition:"transform 80ms,color 100ms,font-weight 80ms"}}>{c}</span>)}</span>
}
