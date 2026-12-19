"use client"

import * as React from "react"

export interface SpectralCloudsProps extends React.HTMLAttributes<HTMLDivElement> {
  width?: number | string; height?: number | string
  color?: string; highlightColor?: string; backgroundColor?: string; speed?: number; steps?: number; octaves?: number
  focal?: number; swirl?: number; swirlFalloff?: number; waveAmp?: number; waveFreq?: number; waveLapse?: number; waveSpeed?: number
  thickness?: number; softness?: number; passthrough?: number; sky?: number; reach?: number; density?: number; spectrum?: number
  colorWave?: number; colorSpeed?: number; colorTwist?: number; bloom?: number; bloomPower?: number; grain?: number; grainRate?: number
  vignette?: number; opacity?: number; cursorSteer?: number; cursorInteraction?: boolean; paused?: boolean; resolution?: number
  targetFps?: number; maxFps?: number; dpr?: number; adaptiveQuality?: boolean; children?: React.ReactNode
}

const vertexShader = `attribute vec2 a_position; varying vec2 v_uv; void main(){v_uv=a_position*.5+.5;gl_Position=vec4(a_position,0.,1.);}`
const fragmentShader = `
precision highp float;
varying vec2 v_uv;
uniform vec2 u_size,u_pointer;
uniform vec3 u_color,u_highlight;
uniform float u_time,u_focal,u_swirl,u_swirlFalloff,u_waveAmp,u_waveFreq,u_waveLapse,u_waveSpeed,u_thickness,u_softness,u_passthrough,u_sky,u_reach,u_density,u_spectrum,u_colorWave,u_colorSpeed,u_colorTwist,u_bloom,u_bloomPower,u_grain,u_grainRate,u_vignette,u_opacity,u_cursorSteer;
uniform int u_steps,u_octaves;
float hash31(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float noise3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float n000=hash31(i),n100=hash31(i+vec3(1.,0.,0.)),n010=hash31(i+vec3(0.,1.,0.)),n110=hash31(i+vec3(1.,1.,0.)),n001=hash31(i+vec3(0.,0.,1.)),n101=hash31(i+vec3(1.,0.,1.)),n011=hash31(i+vec3(0.,1.,1.)),n111=hash31(i+vec3(1.,1.,1.));return mix(mix(mix(n000,n100,f.x),mix(n010,n110,f.x),f.y),mix(mix(n001,n101,f.x),mix(n011,n111,f.x),f.y),f.z);}
float fbm(vec3 p){float value=0.,amp=.55,norm=0.;for(int i=0;i<6;i++){if(i>=u_octaves)break;value+=noise3(p)*amp;norm+=amp;p=p*2.03+vec3(7.1,3.7,5.3);amp*=.5;}return value/max(.001,norm);}
void main(){
 vec2 uv=v_uv;float aspect=u_size.x/max(1.,u_size.y);vec2 q=(uv-.5)*vec2(aspect,1.);q.x-=u_pointer.x*u_cursorSteer;q.y+=u_pointer.y*u_cursorSteer;
 float radius=length(q),angle=atan(q.y,q.x);angle+=u_swirl*exp(-radius*max(.1,u_swirlFalloff))*sin(u_time*.22);q=vec2(cos(angle),sin(angle))*radius;
 float accum=0.,glow=0.;vec3 color=vec3(0.);float reach=max(.2,u_reach),thick=max(.03,u_thickness),stepLen=(reach*(1.+u_passthrough))/float(max(1,u_steps));
 for(int i=0;i<48;i++){if(i>=u_steps)break;float z=(float(i)/float(max(1,u_steps-1))-.5)*reach*2.;vec3 p=vec3(q*u_focal,z);float phase=u_time*u_waveSpeed;float scale=max(.15,u_waveFreq);vec3 warp=vec3(sin(p.y*scale+p.z+phase),cos(p.x*scale*.7-phase),sin(p.x+p.y+phase*.6))*(u_waveAmp*.34);p+=warp;float turb=fbm(p*scale);float layer=exp(-z*z/(thick*thick));float edgeSoft=max(.002,min(.2,u_softness));float cloud=smoothstep(.44-u_density*.035-edgeSoft,.78+edgeSoft,turb+layer*.34);cloud*=smoothstep(-.85,.96,1.-radius*u_sky*.2);cloud*=smoothstep(-reach,reach,z+u_passthrough);float sampleAlpha=1.-exp(-cloud*max(.01,u_density)*stepLen*1.7);float band=.5+.5*sin((p.z*u_colorWave+p.x*u_colorTwist+phase*u_colorSpeed+turb*u_waveLapse)*6.28318);vec3 spectral=.5+.5*cos(6.28318*(band+vec3(0.,.33,.67)));vec3 tint=mix(u_color,spectral,clamp(u_spectrum,0.,1.));float hot=pow(clamp(cloud,0.,1.),max(.2,u_bloomPower))*u_bloom;vec3 sampleColor=mix(tint,u_highlight,clamp(hot,0.,1.));color+=(1.-accum)*sampleAlpha*sampleColor;accum+=(1.-accum)*sampleAlpha;glow=max(glow,hot*cloud);if(accum>.985)break;}
 float edge=clamp(1.-pow(max(abs(q.x)/max(.01,aspect*.5),abs(q.y)*2.),2.)*u_vignette,0.,1.);float grain=(hash31(vec3(gl_FragCoord.xy,floor(u_time*max(1.,u_grainRate))))-.5)*u_grain;float alpha=clamp(accum*u_opacity*edge,0.,1.);color=(color+u_highlight*glow*.32+grain)*u_opacity;gl_FragColor=vec4(color,alpha);
}`

/** An original depth-sampled cloud volume with drifting spectral color and pointer steering. */
export function SpectralClouds({
  color="#7c3aed", highlightColor="#e879f9", backgroundColor="transparent", speed=1, steps=40, octaves=4, focal=1,
  swirl=.6, swirlFalloff=5, waveAmp=.5, waveFreq=4, waveLapse=1.6, waveSpeed=.3, thickness=.25, softness=.008,
  passthrough=.15, sky=7, reach=3.2, density=.8, spectrum=.85, colorWave=12, colorSpeed=.3, colorTwist=1,
  bloom=.35, bloomPower=3, grain=.035, grainRate=24, vignette=.25, opacity=1, cursorSteer=.12,
  cursorInteraction=true, paused=false, resolution=.55, targetFps=60, maxFps=40, dpr=1.25, adaptiveQuality=true,
  width="100%", height="100%", className, style, children, onPointerMove, onPointerLeave, ...props
}: SpectralCloudsProps) {
  const canvas=React.useRef<HTMLCanvasElement>(null),root=React.useRef<HTMLDivElement>(null),pointer=React.useRef({x:0,y:0,active:false}),redraw=React.useRef<null|(()=>void)>(null)
  const [available,setAvailable]=React.useState(true)
  React.useEffect(()=>{
    const el=canvas.current,host=root.current;if(!el||!host)return
    const gl=el.getContext("webgl",{alpha:true,antialias:false,premultipliedAlpha:false});if(!gl){setAvailable(false);return}
    let vs:WebGLShader|null=null,fs:WebGLShader|null=null,program:WebGLProgram|null=null,buffer:WebGLBuffer|null=null
    const compile=(kind:number,source:string)=>{const sh=gl.createShader(kind);if(!sh)throw Error("Shader allocation failed");gl.shaderSource(sh,source);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh)||"Shader compilation failed");return sh}
    try{vs=compile(gl.VERTEX_SHADER,vertexShader);fs=compile(gl.FRAGMENT_SHADER,fragmentShader);program=gl.createProgram();if(!program)throw Error("Program allocation failed");gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program)||"Program link failed");gl.useProgram(program);buffer=gl.createBuffer();if(!buffer)throw Error("Buffer allocation failed");gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);const loc=gl.getAttribLocation(program,"a_position");gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0)}catch{setAvailable(false);if(vs)gl.deleteShader(vs);if(fs)gl.deleteShader(fs);if(program)gl.deleteProgram(program);if(buffer)gl.deleteBuffer(buffer);return}
    setAvailable(true)
    const names=["u_size","u_pointer","u_color","u_highlight","u_time","u_focal","u_swirl","u_swirlFalloff","u_waveAmp","u_waveFreq","u_waveLapse","u_waveSpeed","u_thickness","u_softness","u_passthrough","u_sky","u_reach","u_density","u_spectrum","u_colorWave","u_colorSpeed","u_colorTwist","u_bloom","u_bloomPower","u_grain","u_grainRate","u_vignette","u_opacity","u_cursorSteer","u_steps","u_octaves"]
    const u=Object.fromEntries(names.map(name=>[name,gl.getUniformLocation(program!,name)]))
    const colorCanvas=document.createElement("canvas"),colorContext=colorCanvas.getContext("2d",{willReadFrequently:true})!;colorCanvas.width=colorCanvas.height=1;const parseColor=(value:string):[number,number,number]=>{colorContext.clearRect(0,0,1,1);colorContext.fillStyle="#fff";colorContext.fillStyle=value;colorContext.fillRect(0,0,1,1);const px=colorContext.getImageData(0,0,1,1).data;return[px[0]/255,px[1]/255,px[2]/255]},rgbColor=parseColor(color),rgbHighlight=parseColor(highlightColor);const maxDpr=Math.max(.5,Math.min(3,dpr)),quality=Math.max(.2,Math.min(1,resolution));let w=1,h=1,ratio=1,frame=0,last=0,elapsed=0,visible=true,disposed=false
    const one=(key:string,value:number)=>gl.uniform1f(u[key],Number.isFinite(value)?value:0)
    const draw=()=>{gl.uniform2f(u.u_pointer,pointer.current.active?pointer.current.x:0,pointer.current.active?pointer.current.y:0);gl.uniform3f(u.u_color,...rgbColor);gl.uniform3f(u.u_highlight,...rgbHighlight);one("u_time",elapsed);one("u_focal",focal);one("u_swirl",swirl);one("u_swirlFalloff",swirlFalloff);one("u_waveAmp",waveAmp);one("u_waveFreq",waveFreq);one("u_waveLapse",waveLapse);one("u_waveSpeed",waveSpeed);one("u_thickness",thickness);one("u_softness",softness);one("u_passthrough",passthrough);one("u_sky",sky);one("u_reach",reach);one("u_density",density);one("u_spectrum",spectrum);one("u_colorWave",colorWave);one("u_colorSpeed",colorSpeed);one("u_colorTwist",colorTwist);one("u_bloom",bloom);one("u_bloomPower",bloomPower);one("u_grain",grain);one("u_grainRate",grainRate);one("u_vignette",vignette);one("u_opacity",opacity);one("u_cursorSteer",cursorInteraction?cursorSteer:0);gl.uniform1i(u.u_steps,Math.round(Math.max(8,Math.min(48,steps))));gl.uniform1i(u.u_octaves,Math.round(Math.max(1,Math.min(6,octaves))));gl.drawArrays(gl.TRIANGLES,0,6)}
    redraw.current=draw;const resize=()=>{const b=host.getBoundingClientRect();w=Math.max(1,b.width);h=Math.max(1,b.height);ratio=Math.min(maxDpr,window.devicePixelRatio||1)*quality;el.width=Math.max(1,Math.round(w*ratio));el.height=Math.max(1,Math.round(h*ratio));gl.viewport(0,0,el.width,el.height);gl.uniform2f(u.u_size,w,h);draw()}
    const motion=matchMedia("(prefers-reduced-motion: reduce)"),minimumFrame=1000/Math.max(1,Math.min(targetFps,maxFps));let fpsStart=0,fpsFrames=0
    const tick=(now:number)=>{frame=0;if(last&&now-last<minimumFrame){frame=requestAnimationFrame(tick);return}const dt=last?Math.min(.06,(now-last)/1000):0;last=now;if(!paused&&!motion.matches)elapsed+=dt*speed;draw();fpsFrames++;if(now-fpsStart>1800){if(adaptiveQuality&&fpsFrames<18&&ratio>Math.min(.5,maxDpr*quality)){ratio=Math.max(Math.min(.5,maxDpr*quality),ratio-.15);el.width=Math.round(w*ratio);el.height=Math.round(h*ratio);gl.viewport(0,0,el.width,el.height)}fpsStart=now;fpsFrames=0}if(visible&&!disposed&&!paused&&!motion.matches&&speed!==0)frame=requestAnimationFrame(tick)}
    const refresh=()=>{if(frame)cancelAnimationFrame(frame);frame=0;last=0;if(visible&&!disposed&&!paused&&!motion.matches&&speed!==0)frame=requestAnimationFrame(tick);else draw()}
    const ro=new ResizeObserver(resize),io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;refresh()}),lost=(event:Event)=>{event.preventDefault();disposed=true;if(frame)cancelAnimationFrame(frame);setAvailable(false)},restored=()=>setAvailable(true),change=()=>refresh()
    ro.observe(host);io.observe(host);motion.addEventListener("change",change);el.addEventListener("webglcontextlost",lost);el.addEventListener("webglcontextrestored",restored);resize();if(!paused&&!motion.matches&&speed!==0)frame=requestAnimationFrame(tick)
    return()=>{disposed=true;ro.disconnect();io.disconnect();motion.removeEventListener("change",change);el.removeEventListener("webglcontextlost",lost);el.removeEventListener("webglcontextrestored",restored);if(frame)cancelAnimationFrame(frame);redraw.current=null;if(vs)gl.deleteShader(vs);if(fs)gl.deleteShader(fs);if(program)gl.deleteProgram(program);if(buffer)gl.deleteBuffer(buffer)}
  },[color,highlightColor,speed,steps,octaves,focal,swirl,swirlFalloff,waveAmp,waveFreq,waveLapse,waveSpeed,thickness,softness,passthrough,sky,reach,density,spectrum,colorWave,colorSpeed,colorTwist,bloom,bloomPower,grain,grainRate,vignette,opacity,cursorSteer,cursorInteraction,paused,resolution,targetFps,maxFps,dpr,adaptiveQuality])
  const move=(event:React.PointerEvent<HTMLDivElement>)=>{onPointerMove?.(event);if(event.pointerType==="touch"||!cursorInteraction)return;const box=event.currentTarget.getBoundingClientRect();pointer.current={x:(event.clientX-box.left)/Math.max(1,box.width)-.5,y:(event.clientY-box.top)/Math.max(1,box.height)-.5,active:true};redraw.current?.()}
  const leave=(event:React.PointerEvent<HTMLDivElement>)=>{onPointerLeave?.(event);pointer.current.active=false;redraw.current?.()}
  return <div {...props} ref={root} className={`velocity-spectral-clouds ${className??""}`} onPointerMove={move} onPointerLeave={leave} style={{position:"relative",isolation:"isolate",overflow:"hidden",minHeight:220,width,height,background:backgroundColor,...style}}><canvas ref={canvas} aria-hidden="true" style={{position:"absolute",inset:0,width:"100%",height:"100%",display:available?"block":"none"}}/>{!available&&<div aria-hidden="true" style={{position:"absolute",inset:0,background:`radial-gradient(ellipse at 52% 48%, ${color}, transparent 72%)`,opacity}}/>}<div style={{position:"relative",zIndex:1,minHeight:"inherit",display:"grid",placeItems:"center"}}>{children}</div></div>
}
