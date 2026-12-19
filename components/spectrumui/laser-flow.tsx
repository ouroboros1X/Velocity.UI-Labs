"use client"
import * as React from "react"
export interface LaserFlowProps extends React.HTMLAttributes<HTMLDivElement>{color?:string;children:React.ReactNode}
export function LaserFlow({color="#fb7185",children,className="",...props}:LaserFlowProps){
 const [p,setP]=React.useState({x:50,y:50,on:false})
 return <div {...props} className={`relative isolate overflow-hidden rounded-2xl ${className}`} onPointerMove={e=>{if(e.pointerType==="touch")return;const r=e.currentTarget.getBoundingClientRect();setP({x:(e.clientX-r.left)/r.width*100,y:(e.clientY-r.top)/r.height*100,on:true})}} onPointerLeave={()=>setP(v=>({...v,on:false}))}>
 {children}<span aria-hidden className="pointer-events-none absolute inset-0" style={{opacity:p.on?.85:.15,background:`radial-gradient(ellipse 22% 25% at ${p.x}% ${p.y}%,${color}bb,transparent 75%),conic-gradient(from 0deg at ${p.x}% ${p.y}%,transparent 0deg,${color}55 18deg,transparent 42deg,transparent 360deg)`,filter:"blur(5px)"}}/>
 <span aria-hidden className="pointer-events-none absolute inset-2 rounded-[inherit] border" style={{borderColor:color,opacity:p.on?.5:.08,boxShadow:`inset 0 0 28px ${color}55,0 0 20px ${color}44`}}/>
 </div>
}
