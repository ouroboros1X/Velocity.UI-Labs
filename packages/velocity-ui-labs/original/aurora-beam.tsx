"use client"

import * as React from "react"

export interface AuroraBeamProps extends React.HTMLAttributes<HTMLDivElement> {
  colors?: readonly [string,string,string]
  speed?: number
  sheets?: number
  amplitude?: number
  frequency?: number
  thickness?: number
  spread?: number
  slant?: number
  rays?: number
  grain?: number
  position?: number
  cursorInteraction?: boolean
  paused?: boolean
  opacity?: number
  width?: number | string
  height?: number | string
  children?: React.ReactNode
}

/** A stack of moving aurora curtains with fine rays and pointer-swaying crests. */
export function AuroraBeam({colors=["#ff4ca8","#8b5cf6","#35d9df"],speed=.5,sheets=5,amplitude=.12,frequency=3.2,thickness=.05,spread=.16,slant=.1,rays=.45,grain=.05,position=0,cursorInteraction=true,paused=false,opacity=1,width="100%",height="100%",className,style,children,onPointerMove,onPointerLeave,...props}:AuroraBeamProps){
 const host=React.useRef<HTMLDivElement>(null),canvas=React.useRef<HTMLCanvasElement>(null),pointer=React.useRef({x:.5,y:.5,active:false})
 React.useEffect(()=>{const root=host.current,surface=canvas.current,ctx=surface?.getContext("2d");if(!root||!surface||!ctx)return;const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");let w=1,h=1,frame=0,last=0,time=0,visible=true
  const resize=()=>{const r=root.getBoundingClientRect();w=Math.max(1,r.width);h=Math.max(1,r.height);const d=Math.min(2,window.devicePixelRatio||1);surface.width=w*d;surface.height=h*d;ctx.setTransform(d,0,0,d,0,0);draw()}
  const draw=()=>{ctx.clearRect(0,0,w,h);ctx.save();ctx.globalCompositeOperation="screen";const p=pointer.current,sw=Math.max(1,Math.min(16,Math.round(sheets))),colors3=colors
   for(let n=0;n<sw;n++){const base=(n-(sw-1)/2)*spread+position,phase=time*speed*(.7+n*.11),pointerLift=cursorInteraction&&p.active?(p.y-.5)*amplitude*2:0;ctx.beginPath();let first=true;for(let x=0;x<=w;x+=Math.max(2,w/160)){const u=x/w,crest=base+Math.sin(u*frequency*Math.PI*2+phase)*amplitude+Math.sin(u*frequency*1.9*Math.PI*2-phase*.7+n)*amplitude*.28+u*slant+pointerLift*Math.sin(u*Math.PI);const y=h*(.72-crest);if(first){ctx.moveTo(x,y);first=false}else ctx.lineTo(x,y)}ctx.lineTo(w,h);ctx.lineTo(0,h);ctx.closePath();const grad=ctx.createLinearGradient(0,h*.25,w,h*.8);grad.addColorStop(0,colors3[n%3]);grad.addColorStop(.52,colors3[(n+1)%3]);grad.addColorStop(1,colors3[(n+2)%3]);ctx.globalAlpha=Math.max(.08,Math.min(.5,opacity/sw));ctx.shadowColor=colors3[n%3];ctx.shadowBlur=h*.09;ctx.fillStyle=grad;ctx.fill();ctx.shadowBlur=0
    if(rays>0){ctx.globalAlpha=Math.min(.22,rays*.18);for(let x=0;x<w;x+=Math.max(3,26-rays*20)){const u=x/w,crest=base+Math.sin(u*frequency*Math.PI*2+phase)*amplitude+u*slant,y=h*(.72-crest);const rg=ctx.createLinearGradient(x,y,x,y-h*(thickness+.12));rg.addColorStop(0,colors3[n%3]);rg.addColorStop(1,"transparent");ctx.fillStyle=rg;ctx.fillRect(x,y-h*(thickness+.12),1.5,h*(thickness+.12))}}
   }ctx.restore();if(grain>0){ctx.globalAlpha=Math.min(.09,grain*.1);ctx.fillStyle="#fff";for(let i=0,n=Math.min(1200,Math.floor(w*h*.00035));i<n;i++)ctx.fillRect((i*7919%997)/997*w,(i*3571%991)/991*h,1,1);ctx.globalAlpha=1}}
  const tick=(now:number)=>{if(last)time+=Math.min(48,now-last)*.001;last=now;draw();if(visible&&!paused&&!reduced.matches)frame=requestAnimationFrame(tick)};const ro=new ResizeObserver(resize),io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible&&!paused&&!reduced.matches&&!frame)frame=requestAnimationFrame(tick);else if(!visible&&frame){cancelAnimationFrame(frame);frame=0}});ro.observe(root);io.observe(root);resize();if(!paused&&!reduced.matches)frame=requestAnimationFrame(tick);return()=>{ro.disconnect();io.disconnect();if(frame)cancelAnimationFrame(frame)}
 },[colors.join("|"),speed,sheets,amplitude,frequency,thickness,spread,slant,rays,grain,position,cursorInteraction,paused,opacity])
 const move=(e:React.PointerEvent<HTMLDivElement>)=>{onPointerMove?.(e);const r=e.currentTarget.getBoundingClientRect();pointer.current={x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height,active:true}},leave=(e:React.PointerEvent<HTMLDivElement>)=>{onPointerLeave?.(e);pointer.current.active=false}
 return <div ref={host} className={["velocity-aurora-beam",className].filter(Boolean).join(" ")} onPointerMove={move} onPointerLeave={leave} style={{width,height,opacity,...style} as React.CSSProperties} {...props}><canvas ref={canvas} aria-hidden="true"/><div className="velocity-aurora-beam__content">{children}</div><style>{`.velocity-aurora-beam{position:relative;display:block;min-height:240px;overflow:hidden;isolation:isolate;touch-action:pan-y;background:#090b12}.velocity-aurora-beam>canvas{position:absolute;inset:0;width:100%;height:100%;display:block}.velocity-aurora-beam__content{position:relative;z-index:1;display:grid;place-items:center;min-height:inherit;pointer-events:none}.velocity-aurora-beam__content>*{pointer-events:auto}`}</style></div>
}
