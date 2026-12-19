"use client"
import * as React from "react"
export interface AntigravityFieldProps extends React.HTMLAttributes<HTMLDivElement>{count?:number;color?:string}
type Particle={x:number;y:number;vx:number;vy:number;phase:number}
export function AntigravityField({count=90,color="#a78bfa",className="",children,...props}:AntigravityFieldProps){
 const canvas=React.useRef<HTMLCanvasElement>(null), host=React.useRef<HTMLDivElement>(null)
 const pointer=React.useRef({x:.5,y:.5,active:false}), ripples=React.useRef<Array<{x:number;y:number;r:number}>>([])
 React.useEffect(()=>{const c=canvas.current,el=host.current,ctx=c?.getContext("2d");if(!c||!el||!ctx)return
 let w=1,h=1,frame=0,pts:Particle[]=[]
 const resize=()=>{const r=el.getBoundingClientRect();w=r.width;h=r.height;const d=Math.min(devicePixelRatio||1,2);c.width=w*d;c.height=h*d;c.style.width=w+"px";c.style.height=h+"px";ctx.setTransform(d,0,0,d,0,0);pts=Array.from({length:Math.min(260,Math.max(12,count))},(_,i)=>({x:Math.random()*w,y:Math.random()*h,vx:0,vy:0,phase:i*.37}))}
 const obs=new ResizeObserver(resize);obs.observe(el);resize()
 const draw=()=>{ctx.clearRect(0,0,w,h);const p=pointer.current
 for(const q of pts){const tx=p.active?p.x*w:w/2,ty=p.active?p.y*h:h/2,dx=tx-q.x,dy=ty-q.y,d=Math.hypot(dx,dy)||1
 const force=Math.min(2.2,1800/(d*d+180));q.vx=(q.vx+dx/d*force+Math.sin(q.phase)*.008)*.985;q.vy=(q.vy+dy/d*force+Math.cos(q.phase)*.008)*.985;q.x+=q.vx;q.y+=q.vy;q.phase+=.02
 if(q.x<0||q.x>w||q.y<0||q.y>h){q.x=Math.random()*w;q.y=Math.random()*h;q.vx=q.vy=0}
 ctx.beginPath();ctx.moveTo(q.x-q.vx*2,q.y-q.vy*2);ctx.lineTo(q.x,q.y);ctx.strokeStyle=color;ctx.globalAlpha=.28+Math.min(.55,Math.hypot(q.vx,q.vy)*.1);ctx.lineWidth=1.5;ctx.stroke()
 }
 ripples.current=ripples.current.filter(r=>r.r<Math.max(w,h));for(const r of ripples.current){r.r+=5;ctx.beginPath();ctx.arc(r.x*w,r.y*h,r.r,0,Math.PI*2);ctx.strokeStyle=color;ctx.globalAlpha=Math.max(0,1-r.r/Math.max(w,h));ctx.lineWidth=2;ctx.stroke()}ctx.globalAlpha=1
 frame=requestAnimationFrame(draw)}
 frame=requestAnimationFrame(draw);return()=>{cancelAnimationFrame(frame);obs.disconnect()}
 },[count,color])
 return <div ref={host} {...props} className={`relative min-h-48 overflow-hidden rounded-xl ${className}`} onPointerMove={e=>{if(e.pointerType==="touch")return;const r=e.currentTarget.getBoundingClientRect();pointer.current={x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height,active:true}}} onPointerLeave={()=>{pointer.current.active=false}} onPointerDown={e=>{const r=e.currentTarget.getBoundingClientRect();ripples.current.push({x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height,r:2});pointer.current.active=true}}>
 {children}<canvas ref={canvas} aria-hidden className="pointer-events-none absolute inset-0"/>
 </div>
}
