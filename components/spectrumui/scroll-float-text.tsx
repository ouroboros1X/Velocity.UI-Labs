"use client"
import * as React from "react"
export interface ScrollFloatTextProps extends React.HTMLAttributes<HTMLSpanElement>{
 text:string
 unit?:"word"|"letter"
 effect?:"float"|"blur"|"flip"|"wave"
 distance?:number
 accentColor?:string
}
export function ScrollFloatText({text,unit="word",effect="float",distance=24,accentColor="#f97316",className="",...props}:ScrollFloatTextProps){
 const root=React.useRef<HTMLSpanElement>(null)
 const [progress,setProgress]=React.useState(0)
 React.useEffect(()=>{const el=root.current;if(!el)return
 let frame=0
 const update=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{const r=el.getBoundingClientRect(),vh=innerHeight;setProgress(Math.max(0,Math.min(1,(vh-r.top)/(vh+r.height))))})}
 update();addEventListener("scroll",update,{passive:true});addEventListener("resize",update)
 return()=>{cancelAnimationFrame(frame);removeEventListener("scroll",update);removeEventListener("resize",update)}
 },[])
 const chunks=unit==="letter"?Array.from(text):text.split(/(\s+)/)
 return <span {...props} ref={root} className={`inline-block ${className}`} aria-label={text}>{chunks.map((part,i)=>{const stagger=Math.max(0,Math.min(1,(progress*chunks.length-i*.22)/(chunks.length*.45)));const style:React.CSSProperties={display:"inline-block",whiteSpace:/^\s+$/.test(part)?"pre":"normal",opacity:.45+.55*stagger,transform:effect==="flip"?`perspective(400px) rotateX(${(1-stagger)*70}deg) translateY(${(1-stagger)*distance}px)`:`translateY(${(1-stagger)*distance}px)`,filter:effect==="blur"?`blur(${(1-stagger)*8}px)`:undefined,color:stagger>.85?accentColor:undefined,transition:"opacity 100ms linear,color 180ms,filter 100ms,transform 100ms",transitionDelay:effect==="wave"?`${i*18}ms`:"0ms"};return <span key={i} aria-hidden="true" style={style}>{part}</span>})}</span>
}
