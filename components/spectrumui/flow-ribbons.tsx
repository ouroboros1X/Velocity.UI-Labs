"use client"
import * as React from "react"

export interface FlowRibbonsProps extends React.HTMLAttributes<HTMLDivElement> {
  mode?: "ribbons" | "metaballs" | "cubes" | "splash"
  color?: string
  count?: number
}

/** Pointer-driven spring ribbons or merging liquid forms, rendered in a scoped canvas. */
export function FlowRibbons({ mode = "ribbons", color = "#f97316", count = 4, className = "", ...props }: FlowRibbonsProps) {
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const host = React.useRef<HTMLDivElement>(null)
  const pointer = React.useRef({ x: 0.5, y: 0.5, active: false })
  const bursts = React.useRef<Array<{x:number;y:number;age:number;seed:number}>>([])
  React.useEffect(() => {
    const c=canvas.current, el=host.current, ctx=c?.getContext("2d")
    if(!c||!el||!ctx)return
    let frame=0, w=1,h=1,t=0
    const resize=()=>{const r=el.getBoundingClientRect();w=r.width;h=r.height;const d=Math.min(devicePixelRatio||1,2);c.width=w*d;c.height=h*d;ctx.setTransform(d,0,0,d,0,0)}
    const observer=new ResizeObserver(resize);observer.observe(el);resize()
    const draw=()=>{
      t+=0.012
      ctx.clearRect(0,0,w,h)
      const p=pointer.current, tx=p.active?p.x*w:w*.5, ty=p.active?p.y*h:h*.55
      if(mode==="splash"){
        for(const b of bursts.current){
          b.age+=0.012
          for(let i=0;i<18;i++){
            const a=i*Math.PI*2/18+b.seed, r=b.age*(28+10*Math.sin(i*3+b.seed))
            ctx.beginPath();ctx.arc(b.x*w+Math.cos(a)*r,b.y*h+Math.sin(a)*r,Math.max(.4,3*(1-b.age)),0,Math.PI*2)
            ctx.fillStyle=color;ctx.globalAlpha=Math.max(0,1-b.age);ctx.fill()
          }
        }
        bursts.current=bursts.current.filter(b=>b.age<1)
      } else if(mode==="cubes"){
        const gap=38, size=15, cols=Math.ceil(w/gap), rows=Math.ceil(h/gap)
        for(let row=0;row<rows;row++)for(let col=0;col<cols;col++){
          const x=col*gap+gap/2,y=row*gap+gap/2,dx=tx-x,dy=ty-y,dist=Math.hypot(dx,dy)
          const influence=Math.max(0,1-dist/150),angle=Math.atan2(dy,dx)*influence
          ctx.save();ctx.translate(x,y);ctx.rotate(angle+Math.sin(t+col+row)*influence*.2)
          ctx.strokeStyle=color;ctx.globalAlpha=.22+influence*.7;ctx.lineWidth=1.4
          ctx.strokeRect(-size/2,-size/2,size,size)
          ctx.beginPath();ctx.moveTo(-size/2,-size/2);ctx.lineTo(0,-size);ctx.lineTo(size/2,-size/2)
          ctx.moveTo(size/2,-size/2);ctx.lineTo(size,-size);ctx.lineTo(size/2,size/2)
          ctx.stroke();ctx.restore()
        }
      } else if(mode==="metaballs"){
        ctx.save();ctx.filter="blur(12px) contrast(18)"
        for(let i=0;i<6;i++){
          const phase=t+i*Math.PI/3, x=tx+Math.cos(phase)*Math.min(w,h)*.2, y=ty+Math.sin(phase*1.2)*Math.min(w,h)*.19
          const g=ctx.createRadialGradient(x,y,2,x,y,27)
          g.addColorStop(0,color);g.addColorStop(1,"transparent")
          ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,28,0,Math.PI*2);ctx.fill()
        }
        ctx.restore()
      } else {
        for(let i=0;i<Math.max(1,Math.min(12,count));i++){
          ctx.beginPath()
          for(let s=0;s<=48;s++){
            const u=s/48, wave=Math.sin(u*8+t+i*.72)*18*(1-u)
            const x=tx+(u-.5)*w*.85, y=ty+(u-.5)*70+wave+i*7
            if(!s)ctx.moveTo(x,y);else ctx.lineTo(x,y)
          }
          ctx.strokeStyle=color;ctx.globalAlpha=.18+i*.045;ctx.lineWidth=1.5+(i%3);ctx.stroke()
        }
      }
      frame=requestAnimationFrame(draw)
    }
    frame=requestAnimationFrame(draw)
    return()=>{cancelAnimationFrame(frame);observer.disconnect()}
  },[mode,color,count])
  return <div ref={host} {...props} className={`relative min-h-48 overflow-hidden rounded-xl ${className}`}
    onPointerMove={e=>{if(e.pointerType==="touch")return;pointer.current.active=true;const r=e.currentTarget.getBoundingClientRect();pointer.current={x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height,active:true}}}
    onPointerLeave={()=>{pointer.current.active=false}} onPointerDown={e=>{if(mode==="splash"){const r=e.currentTarget.getBoundingClientRect();bursts.current.push({x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height,age:0,seed:Math.random()*6});pointer.current.active=true}}}>
    {props.children}<canvas ref={canvas} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full"/>
  </div>
}
