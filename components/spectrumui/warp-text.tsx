"use client"
import * as React from "react"
export interface WarpTextProps extends React.HTMLAttributes<HTMLSpanElement>{text:string;strength?:number;color?:string}
export function WarpText({text,strength=16,color="#a78bfa",className="",...props}:WarpTextProps){
 const root=React.useRef<HTMLSpanElement>(null),canvas=React.useRef<HTMLCanvasElement>(null),point=React.useRef<{x:number;y:number}|null>(null)
 React.useEffect(()=>{const host=root.current,c=canvas.current,ctx=c?.getContext("2d");if(!host||!c||!ctx)return
 const draw=()=>{const r=host.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);c.width=r.width*d;c.height=r.height*d;c.style.width=r.width+"px";c.style.height=r.height+"px";ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,r.width,r.height);if(!point.current)return
 const p=point.current,rad=74,copy=document.createElement("canvas"),cc=copy.getContext("2d");if(!cc)return;copy.width=r.width*d;copy.height=r.height*d
 cc.scale(d,d);cc.font=getComputedStyle(host).font;cc.textBaseline="middle";cc.fillStyle=getComputedStyle(host).color;cc.fillText(text,0,r.height/2)
 ctx.save();ctx.beginPath();ctx.arc(p.x,p.y,rad,0,Math.PI*2);ctx.clip();ctx.drawImage(copy,0,0,r.width,r.height)
 const image=ctx.getImageData(Math.max(0,(p.x-rad)*d),Math.max(0,(p.y-rad)*d),Math.min(148*d,c.width),Math.min(148*d,c.height));const data=image.data
 for(let y=0;y<image.height;y++)for(let x=0;x<image.width;x++){const dx=x/d-(p.x-rad),dy=y/d-(p.y-rad),dist=Math.hypot(dx,dy);if(dist<rad){const shift=Math.sin((rad-dist)/rad*Math.PI)*strength*d;const idx=(y*image.width+x)*4,src=(y*image.width+Math.max(0,x-Math.floor(shift)))*4;data[idx]=data[src];data[idx+1]=data[src+1];data[idx+2]=data[src+2]}}
 ctx.putImageData(image,Math.max(0,(p.x-rad)*d),Math.max(0,(p.y-rad)*d));ctx.strokeStyle=color;ctx.globalAlpha=.65;ctx.lineWidth=1;ctx.beginPath();ctx.arc(p.x,p.y,rad,0,Math.PI*2);ctx.stroke();ctx.restore()
 }
 const move=(e:PointerEvent)=>{const r=host.getBoundingClientRect();point.current={x:e.clientX-r.left,y:e.clientY-r.top};draw()}
 const leave=()=>{point.current=null;draw()}
 host.addEventListener("pointermove",move);host.addEventListener("pointerleave",leave);const obs=new ResizeObserver(draw);obs.observe(host);draw();return()=>{host.removeEventListener("pointermove",move);host.removeEventListener("pointerleave",leave);obs.disconnect()}
 },[text,strength,color])
 return <span {...props} ref={root} className={`relative inline-block ${className}`}><span aria-label={text}>{text}</span><canvas aria-hidden className="pointer-events-none absolute inset-0"/></span>
}
