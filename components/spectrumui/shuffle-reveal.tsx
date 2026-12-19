"use client"
import * as React from "react"
const GLYPHS="ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
export interface ShuffleRevealProps extends React.HTMLAttributes<HTMLSpanElement>{text:string;duration?:number;stagger?:number;trigger?:number}
export function ShuffleReveal({text,duration=700,stagger=24,trigger=0,className="",...props}:ShuffleRevealProps){
 const [shown,setShown]=React.useState(text), timers=React.useRef<number[]>([])
 React.useEffect(()=>{timers.current.forEach(clearInterval);timers.current=[];const chars=Array.from(text);setShown(chars.map(c=>c===" "?" ":GLYPHS[Math.random()*GLYPHS.length|0]).join(""))
 chars.forEach((target,i)=>{if(target===" ")return;let ticks=0;const start=window.setTimeout(()=>{const timer=window.setInterval(()=>{ticks++;setShown(prev=>{const a=Array.from(prev);a[i]=ticks>Math.max(1,duration/42)?target:GLYPHS[Math.random()*GLYPHS.length|0];return a.join("")});if(ticks>Math.max(1,duration/42))window.clearInterval(timer)},42);timers.current.push(timer)},i*stagger);timers.current.push(start)})
 return()=>timers.current.forEach(clearInterval)
 },[text,duration,stagger,trigger])
 return <span {...props} className={`font-mono tabular-nums ${className}`} aria-label={text}>{shown}</span>
}
