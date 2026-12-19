"use client"
import * as React from "react"
export interface TextCursorTrailProps extends React.HTMLAttributes<HTMLDivElement>{stamp?:string;trail?:number;mode?:"stamp"|"ribbon";color?:string;children:React.ReactNode}
type Mark={id:number;x:number;y:number;angle:number}
export function TextCursorTrail({stamp="✦",trail=8,mode="stamp",color="#f97316",children,className="",...props}:TextCursorTrailProps){
 const [marks,setMarks]=React.useState<Mark[]>([])
 const last=React.useRef(0),seq=React.useRef(0)
 return <div {...props} className={`relative overflow-hidden ${className}`} onPointerMove={e=>{if(e.pointerType==="touch")return;const t=performance.now();if(t-last.current<42)return;last.current=t;const r=e.currentTarget.getBoundingClientRect();setMarks(a=>[...a.slice(-Math.max(1,trail-1)),{id:++seq.current,x:e.clientX-r.left,y:e.clientY-r.top,angle:Math.atan2(e.movementY,e.movementX)*180/Math.PI}])}} onPointerLeave={()=>setMarks([])}>
 {children}{marks.map((m,i)=><span key={m.id} aria-hidden className={`pointer-events-none absolute select-none ${mode==="ribbon"?"font-serif italic":"font-bold"}`} style={{left:m.x,top:m.y,color,opacity:(i+1)/marks.length*.72,transform:`translate(-50%,-50%) rotate(${mode==="ribbon"?m.angle:0}deg) scale(${.65+i/Math.max(1,marks.length)*.55})`,transition:"opacity 180ms,transform 180ms",fontSize:mode==="ribbon"?22:18}}>{stamp}</span>)}
 </div>
}
