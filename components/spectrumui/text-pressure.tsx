"use client"
import * as React from "react"
export interface TextPressureProps extends React.HTMLAttributes<HTMLSpanElement>{text:string;strength?:number;accentColor?:string}
export function TextPressure({text,strength=1,accentColor="#f97316",className="",...props}:TextPressureProps){
 const root=React.useRef<HTMLSpanElement>(null),chars=React.useRef<HTMLSpanElement[]>([])
 const reset=()=>chars.current.forEach(n=>{n.style.setProperty("--p","0");n.style.setProperty("--wave","0")})
 const update=(e:React.PointerEvent<HTMLSpanElement>)=>{if(e.pointerType==="touch")return;chars.current.forEach(n=>{const r=n.getBoundingClientRect(),d=Math.hypot(e.clientX-(r.left+r.width/2),e.clientY-(r.top+r.height/2)),p=Math.max(0,1-d/130)*Math.max(0,strength);n.style.setProperty("--p",String(Math.min(1.5,p)))})}
 return <span {...props} ref={root} role="img" aria-label={text} className={`inline-block ${className}`} onPointerMove={update} onPointerLeave={reset} onClick={e=>{props.onClick?.(e);chars.current.forEach((n,i)=>{n.style.setProperty("--wave","1");setTimeout(()=>n.style.setProperty("--wave","0"),450+i*16)})}}>{Array.from(text).map((c,i)=><span aria-hidden key={i} ref={n=>{if(n)chars.current[i]=n}} style={{display:"inline-block",whiteSpace:c===" "?"pre":"normal",transformOrigin:"bottom",transform:"translateY(calc(var(--p,0) * -5px)) scaleY(calc(1 + var(--p,0) * .32)) scaleX(calc(1 + var(--p,0) * .1))",color:"color-mix(in srgb, currentColor calc(100% - var(--p,0) * 35%), "+accentColor+" calc(var(--p,0) * 35%))",transition:"transform 100ms,color 120ms",filter:"blur(calc(var(--wave,0) * 1px))"}}>{c}</span>)}</span>
}
