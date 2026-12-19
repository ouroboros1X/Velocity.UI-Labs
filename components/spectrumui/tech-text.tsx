"use client"
import * as React from "react"
export interface TechTextProps extends React.HTMLAttributes<HTMLSpanElement>{text:string;color?:string}
export function TechText({text,color="#38bdf8",className="",...props}:TechTextProps){
 const [active,setActive]=React.useState(false),[pulse,setPulse]=React.useState(0)
 return <span {...props} className={`relative inline-block ${className}`} onPointerMove={e=>{if(e.pointerType!=="touch")setActive(true)}} onPointerLeave={()=>setActive(false)} onClick={()=>setPulse(x=>x+1)}>
 <span className="relative z-10">{text}</span><span aria-hidden className="pointer-events-none absolute inset-0" style={{opacity:active?1:0,color,textShadow:`0 0 10px ${color}`,WebkitTextStroke:`1px ${color}`,transform:active?"translateY(-1px)":"none",transition:"opacity 180ms,transform 180ms"}}>{text}</span>
 <span aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden" style={{opacity:active?1:0}}>{Array.from(text).map((c,i)=><i key={i} className="absolute top-0 h-full border-l border-dashed" style={{left:`${(i/Math.max(1,text.length))*100}%`,color,borderColor:color,transform:`translateY(${active?(i%2?2:-2):0}px)`,transition:"transform 150ms",height:"100%"}}/>)}</span>
 <style>{`@keyframes tech-text-scan{0%{transform:translateX(-110%)}100%{transform:translateX(110%)}} .tech-text-scan-${pulse}{position:absolute;inset:0;background:linear-gradient(90deg,transparent,${color}55,transparent);animation:tech-text-scan .5s ease-out}`}</style>{pulse>0&&<b key={pulse} aria-hidden className={`tech-text-scan-${pulse}`} />}
 </span>
}
