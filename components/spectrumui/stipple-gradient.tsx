"use client"

import * as React from "react"

export interface StippleGradientProps extends React.HTMLAttributes<HTMLDivElement> {
  width?:number|string; height?:number|string
  colors?: readonly [string,string]; backgroundColor?: string; drift?: number; speed?: number; warp?: number; scale?: number
  layers?: number; spread?: number; angle?: number; levels?: number; pixelSize?: number; seed?: number; interactive?: boolean
  stir?: number; tide?: number; intro?: boolean; paused?: boolean; quality?: number; children?: React.ReactNode
}
export interface StippleGradientHandle { replay():void; tide(x?:number,y?:number):void }

/** An animated, folded corner-gradient rendered as an original quantized stipple field. */
export const StippleGradient=React.forwardRef<StippleGradientHandle,StippleGradientProps>(function StippleGradient({
  colors=["#5227ff","#ff6b4a"],backgroundColor="#0a0a0a",drift=32,speed=1,warp=1,scale=1,layers=10,spread=1,angle=0,levels=4,pixelSize=1,seed=0,
  interactive=true,stir=1,tide=1,intro=true,paused=false,quality=.65,width="100%",height="100%",children,className,style,onPointerMove,onPointerLeave,onClick,...props
},ref){
  const root=React.useRef<HTMLDivElement>(null),canvas=React.useRef<HTMLCanvasElement>(null),pointer=React.useRef({x:.5,y:.5,active:false}),pulses=React.useRef<{x:number;y:number;start:number;power:number}[]>([]),redraw=React.useRef<null|(()=>void)>(null),[replayKey,setReplayKey]=React.useState(0)
  React.useImperativeHandle(ref,()=>({replay:()=>setReplayKey(value=>value+1),tide:(x=.5,y=.5)=>{pulses.current.push({x:Math.max(0,Math.min(1,x)),y:Math.max(0,Math.min(1,y)),start:performance.now(),power:tide});redraw.current?.()}}),[tide])
  React.useEffect(()=>{
    const host=root.current,surface=canvas.current,ctx=surface?.getContext("2d");if(!host||!surface||!ctx)return
    const colorCanvas=document.createElement("canvas"),colorContext=colorCanvas.getContext("2d",{willReadFrequently:true})!;colorCanvas.width=colorCanvas.height=1
    const rgb=(value:string)=>{colorContext.clearRect(0,0,1,1);colorContext.fillStyle="#fff";colorContext.fillStyle=value;colorContext.fillRect(0,0,1,1);const d=colorContext.getImageData(0,0,1,1).data;return[d[0],d[1],d[2]]}
    const c0=rgb(colors[0]),c1=rgb(colors[1]),bg=rgb(backgroundColor==="transparent"?"#0a0a0a":backgroundColor),motion=matchMedia("(prefers-reduced-motion: reduce)")
    const off=document.createElement("canvas"),offCtx=off.getContext("2d");if(!offCtx)return
    let frame=0,last=0,time=0,w=1,h=1,ratio=1,visible=true,actualQuality=Math.max(.25,Math.min(1,quality)),buffer=new Uint8ClampedArray(4),introEpoch=0,output:ImageData|null=null
    const resize=()=>{const r=host.getBoundingClientRect();w=Math.max(1,r.width);h=Math.max(1,r.height);ratio=Math.min(2,devicePixelRatio||1)*actualQuality;surface.width=Math.max(1,Math.round(w*ratio));surface.height=Math.max(1,Math.round(h*ratio));draw()}
    const mix=(a:number,b:number,t:number)=>a+(b-a)*t
    const draw=()=>{
      const cell=Math.max(.65,Math.min(8,pixelSize)),step=Math.max(.22,cell/Math.max(.25,actualQuality),Math.sqrt(w*h/120000)),rw=Math.max(1,Math.ceil(w/step)),rh=Math.max(1,Math.ceil(h/step));if(off.width!==rw||off.height!==rh){off.width=rw;off.height=rh;output=offCtx.createImageData(rw,rh)}
      const image=output??offCtx.createImageData(rw,rh);output=image;const data=image.data,n=Math.max(1,Math.min(10,Math.round(layers))),quant=Math.max(2,Math.min(16,Math.round(levels))),rot=angle*Math.PI/180,cs=Math.cos(rot),sn=Math.sin(rot),now=performance.now(),tl=c0,tr=[mix(c0[0],255,.22),mix(c0[1],c1[1],.4),mix(c1[2],255,.18)],bl=bg
      const activePulses=pulses.current.filter(p=>now-p.start<1500);pulses.current=activePulses
      for(let y=0;y<rh;y++)for(let x=0;x<rw;x++){
        let u=x/Math.max(1,rw-1)-.5,v=y/Math.max(1,rh-1)-.5;const ru=u*cs-v*sn,rv=u*sn+v*cs;u=ru;v=rv
        let wx=0,wy=0;for(let k=0;k<n;k++){const f=(k+1)*Math.max(.1,scale)*2.4,phase=time*.00018*speed*(1+k*.08)+seed*12.7+k*2.17;wx+=Math.sin((u*f+phase)+Math.sin(v*f*.72-phase*.7))*warp/(n*.74);wy+=Math.cos(v*f*.82-phase+Math.sin(u*f*.61+phase*.8))*warp/(n*.74)}
        const ptr=pointer.current,dx=u-(ptr.x-.5),dy=v-(ptr.y-.5),near=interactive&&ptr.active?Math.max(0,1-Math.hypot(dx,dy)*4)*stir:0;u+=wx+near*dx*.35;v+=wy+near*dy*.35
        const blendX=Math.pow(Math.max(0,Math.min(1,u+.5)),Math.max(.08,spread)),blendY=Math.pow(Math.max(0,Math.min(1,v+.5)),Math.max(.08,spread)),corner=Math.min(1,Math.abs(blendX-blendY)*1.1),breath=Math.sin(time*.00011*speed+seed)*Math.min(1,Math.max(0,drift)/120)*.08
        for(let channel=0;channel<3;channel++){const top=mix(tl[channel],tr[channel],blendX+breath),bottom=mix(bl[channel],c1[channel],blendX-breath);buffer[channel]=Math.round(mix(top,bottom,blendY));}
        for(const pulse of activePulses){const age=(now-pulse.start)/1500,dist=Math.hypot(x/rw-pulse.x,y/rh-pulse.y),ring=Math.abs(dist-age*.9);if(ring<.09){const light=(1-age)*pulse.power*(1-ring/.09);for(let q=0;q<3;q++)buffer[q]=mix(buffer[q],q===0?255:q===1?185:255,Math.max(0,Math.min(.75,light)))}}
        const threshold=(((x*13+y*7+seed*17)&15)/16-.5)*255/quant;for(let ch=0;ch<3;ch++)data[(y*rw+x)*4+ch]=Math.max(0,Math.min(255,Math.round((buffer[ch]+threshold)/255*(quant-1))/(quant-1)*255));data[(y*rw+x)*4+3]=backgroundColor==="transparent"?Math.round(255*(1-Math.max(0,Math.min(1,(1-blendX)*blendY)))):255
      }
      offCtx.putImageData(image,0,0);ctx.clearRect(0,0,surface.width,surface.height);ctx.imageSmoothingEnabled=false;ctx.drawImage(off,0,0,surface.width,surface.height)
      if(intro&&backgroundColor!=="transparent"&&time-introEpoch<1000){ctx.save();ctx.globalAlpha=1-Math.max(0,Math.min(1,(time-introEpoch)/1000));ctx.fillStyle=backgroundColor;ctx.fillRect(0,0,surface.width,surface.height);ctx.restore()}
    }
    const tick=(now:number)=>{frame=0;const dt=last?Math.min(50,now-last):16;last=now;if(!paused&&!motion.matches)time+=dt;draw();if(visible&&!paused&&!motion.matches)frame=requestAnimationFrame(tick)}
    const refresh=()=>{if(frame)cancelAnimationFrame(frame);frame=0;last=0;if(visible&&!paused&&!motion.matches)frame=requestAnimationFrame(tick);else draw()}
    redraw.current=refresh
    const ro=new ResizeObserver(resize),io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;refresh()}),change=()=>refresh()
    ro.observe(host);io.observe(host);motion.addEventListener("change",change);resize();if(!paused&&!motion.matches)frame=requestAnimationFrame(tick)
    return()=>{ro.disconnect();io.disconnect();motion.removeEventListener("change",change);if(frame)cancelAnimationFrame(frame);redraw.current=null}
  },[colors[0],colors[1],backgroundColor,drift,speed,warp,scale,layers,spread,angle,levels,pixelSize,seed,interactive,stir,tide,intro,paused,quality,replayKey])
  const move=(event:React.PointerEvent<HTMLDivElement>)=>{onPointerMove?.(event);if(event.pointerType==="touch"||!interactive)return;const r=event.currentTarget.getBoundingClientRect();pointer.current={x:(event.clientX-r.left)/Math.max(1,r.width),y:(event.clientY-r.top)/Math.max(1,r.height),active:true};redraw.current?.()}
  const leave=(event:React.PointerEvent<HTMLDivElement>)=>{onPointerLeave?.(event);pointer.current.active=false;redraw.current?.()}
  const click=(event:React.MouseEvent<HTMLDivElement>)=>{onClick?.(event);if(!interactive||event.defaultPrevented)return;const r=event.currentTarget.getBoundingClientRect();pulses.current.push({x:(event.clientX-r.left)/Math.max(1,r.width),y:(event.clientY-r.top)/Math.max(1,r.height),start:performance.now(),power:tide});redraw.current?.()}
  return <div {...props} ref={root} className={`velocity-stipple-gradient ${className??""}`} onPointerMove={move} onPointerLeave={leave} onClick={click} style={{position:"relative",display:"block",minHeight:240,width,height,overflow:"hidden",isolation:"isolate",background:backgroundColor,...style}}><canvas ref={canvas} aria-hidden="true" style={{position:"absolute",inset:0,width:"100%",height:"100%",display:"block"}}/><div style={{position:"relative",zIndex:1,minHeight:"inherit",display:"grid",placeItems:"center"}}>{children}</div></div>
})
