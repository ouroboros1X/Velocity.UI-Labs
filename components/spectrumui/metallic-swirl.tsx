"use client"

import * as React from "react"

export interface MetallicSwirlProps extends React.HTMLAttributes<HTMLDivElement> {
  width?: number | string
  height?: number | string
  mode?: "metal" | "blend"
  colors?: readonly [string,string]
  sheen?: number
  contrast?: number
  saturation?: number
  grain?: number
  dropSize?: number
  detail?: number
  interactive?: boolean
  intro?: boolean
  speed?: number
  zoom?: number
  iterations?: number
  sampleGap?: number
  tangentForce?: number
  gradientForce?: number
  colorPhaseR?: number
  colorPhaseG?: number
  colorPhaseB?: number
  colorRange?: number
  colorBias?: number
  brightness?: number
  backgroundColor?: string
  opacity?: number
  cursorInteraction?: boolean
  cursorIntensity?: number
  paused?: boolean
  children?: React.ReactNode
  onClick?: React.MouseEventHandler<HTMLDivElement>
}

const vertexShader = `attribute vec2 a_position; varying vec2 v_uv; void main(){ v_uv=(a_position+1.0)*0.5; gl_Position=vec4(a_position,0.0,1.0); }`
const fragmentShader = `
precision highp float;
varying vec2 v_uv;
uniform vec2 u_resolution;
uniform vec2 u_drop;
uniform vec3 u_colorA,u_colorB;
uniform float u_blendMode,u_sheen,u_contrast,u_saturation,u_grain,u_dropTime,u_dropActive,u_dropSize,u_introProgress;
uniform float u_time;
uniform float u_zoom;
uniform int u_iterations;
uniform float u_sampleGap;
uniform float u_tangentForce;
uniform float u_gradientForce;
uniform vec3 u_phase;
uniform float u_colorRange;
uniform float u_colorBias;
uniform float u_brightness;
uniform vec2 u_pointer;
uniform float u_cursorActive;
uniform float u_cursorIntensity;
uniform vec3 u_background;
float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y); }
vec2 gradient(vec2 p,float e){ return vec2(noise(p+vec2(e,0.))-noise(p-vec2(e,0.)),noise(p+vec2(0.,e))-noise(p-vec2(0.,e)))/(2.0*e); }
void main(){
  vec2 uv=v_uv; vec2 p=(uv-.5)*vec2(u_resolution.x/max(1.,u_resolution.y),1.0)*u_zoom;
  vec2 pointer=(u_pointer-.5)*vec2(u_resolution.x/max(1.,u_resolution.y),1.0)*u_zoom;
  float cursor= u_cursorActive*exp(-dot(p-pointer,p-pointer)*.7)*u_cursorIntensity;
  float phase=u_time;
  for(int i=0;i<12;i++){
    if(i>=u_iterations) break;
    float scale=1.0+float(i)*.31;
    vec2 center=vec2(sin(phase*.17+float(i)*1.7),cos(phase*.13-float(i)*1.1))*.26;
    vec2 radial=p-center; float r=max(.08,length(radial));
    vec2 tangent=vec2(-radial.y,radial.x)/r;
    float field=noise(p*scale+vec2(phase*.12,-phase*.09));
    vec2 grad=gradient(p*scale+phase*.035,max(.002,u_sampleGap));
    vec2 drift=normalize(grad+vec2(.0001));
    p += tangent*(u_tangentForce/scale)*(.16+field*.26+cursor*.3);
    p += drift*(u_gradientForce/scale)*(field-.45+cursor*.14);
    p += vec2(-radial.y,radial.x)/(r*r+1.5)*cursor*.13;
  }
  float field=noise(p*1.45+vec2(phase*.08,-phase*.06));
  if(u_blendMode>.5){
    float flow=sin((p.x+p.y*.58+noise(p*2.0)*.55)*2.9+field*5.4);
    float mixValue=pow(clamp(.5+.5*flow,0.,1.),max(.2,2.0-u_contrast));
    vec3 fluid=mix(u_colorA,u_colorB,mixValue);
    float luma=dot(fluid,vec3(.299,.587,.114));fluid=mix(vec3(luma),fluid,clamp(u_saturation,0.,2.));
    float dropDistance=length(uv-u_drop);float ink=u_dropActive*exp(-dropDistance*dropDistance/max(.0001,u_dropSize*u_dropSize)) * exp(-u_dropTime*1.45);
    fluid=mix(fluid,mix(u_colorB,u_colorA,clamp(u_dropTime*.7,0.,1.)),clamp(ink,0.,.94));
    float silk=pow(clamp(1.-abs(flow),0.,1.),4.)*u_sheen;fluid=mix(fluid,vec3(1.),clamp(silk,0.,.65));
    fluid+=(hash(gl_FragCoord.xy+u_time*17.)-.5)*u_grain;
    fluid=mix(u_background,fluid,clamp(u_introProgress,0.,1.));
    gl_FragColor=vec4(fluid,1.);return;
  }
  float rings=sin((p.x+p.y*.58+noise(p*2.0)*.55)*2.9+field*5.4);
  float ridge=pow(clamp(1.0-abs(rings),0.0,1.0),mix(1.0,9.0,u_colorRange));
  float silver=pow(clamp(.5+.5*sin((p.x-p.y)*3.4+field*8.0),0.0,1.0),3.0);
  vec3 rainbow=.5+.5*cos(6.28318*(vec3(field,field+.16,field+.32)+u_phase));
  rainbow=mix(vec3(field),rainbow,clamp(u_colorRange,0.0,1.0));
  float chrome=clamp((.13+ridge*.78+silver*.43)*u_brightness,0.0,1.7);
  vec3 metal=mix(vec3(.018,.023,.035),vec3(.82,.88,.98),chrome);
  metal=mix(metal,metal*rainbow*(.3+u_colorBias*1.4),clamp(u_colorRange,0.0,1.0)*.76);
  metal+=vec3(1.0,.97,.9)*pow(ridge,5.0)*.35;
  float vignette=smoothstep(1.05,.12,length((uv-.5)*vec2(u_resolution.x/max(1.,u_resolution.y),1.0)));
  metal=mix(u_background,metal,clamp(vignette+.12,0.0,1.0));
  gl_FragColor=vec4(metal,1.0);
}`

function shader(gl: WebGLRenderingContext, type: number, source: string) {
  const value = gl.createShader(type)
  if (!value) return null
  gl.shaderSource(value, source); gl.compileShader(value)
  if (!gl.getShaderParameter(value, gl.COMPILE_STATUS)) { gl.deleteShader(value); return null }
  return value
}

export interface MetallicSwirlHandle { drop(x?:number,y?:number):void; replay():void }

/** A procedural liquid-metal or two-tone fluid-swirl background with pointer turbulence. */
export const MetallicSwirl = React.forwardRef<MetallicSwirlHandle, MetallicSwirlProps>(function MetallicSwirl({
  width = "100%", height = "100%", mode = "metal", colors = ["#8a1f8f", "#ff4a9e"], sheen = .4, contrast = 1, saturation = 1, grain = 0, dropSize = 1, detail = 5, interactive = true, intro = true, speed = 1, zoom = 6, iterations = 12, sampleGap = .095,
  tangentForce = .75, gradientForce = .15, colorPhaseR = 3.11, colorPhaseG = 3.11,
  colorPhaseB = 3.11, colorRange = .75, colorBias = .5, brightness = 1,
  backgroundColor = "#08090c", opacity = 1, cursorInteraction = false, cursorIntensity = 1,
  paused = false, className, style, children, onPointerMove, onPointerLeave, onClick, ...props
}: MetallicSwirlProps, ref) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const rootRef = React.useRef<HTMLDivElement>(null)
  const renderRef = React.useRef<((time: number) => void) | null>(null)
  const rafRef = React.useRef(0)
  const pointer = React.useRef({ x: .5, y: .5, active: false })
  const drop = React.useRef({x:.5,y:.5,started:0,active:false})
  const introAt = React.useRef(0)
  const pulseRef = React.useRef({ drop: (x=.5,y=.5)=>{ drop.current={x,y,started:performance.now(),active:true};renderRef.current?.(performance.now()) }, replay: ()=>{introAt.current=performance.now();renderRef.current?.(performance.now())} })
  const config = React.useRef({ mode, colors, sheen, contrast, saturation, grain, dropSize, detail, interactive, intro, speed, zoom, iterations, sampleGap, tangentForce, gradientForce, colorPhaseR, colorPhaseG, colorPhaseB, colorRange, colorBias, brightness, backgroundColor, cursorInteraction, cursorIntensity, paused })
  config.current = { mode, colors, sheen, contrast, saturation, grain, dropSize, detail, interactive, intro, speed, zoom, iterations, sampleGap, tangentForce, gradientForce, colorPhaseR, colorPhaseG, colorPhaseB, colorRange, colorBias, brightness, backgroundColor, cursorInteraction, cursorIntensity, paused }
  React.useImperativeHandle(ref,()=>({drop:(x=.5,y=.5)=>pulseRef.current.drop(x,y),replay:()=>pulseRef.current.replay()}),[])
  const [supported, setSupported] = React.useState(true)

  React.useEffect(() => {
    const canvas = canvasRef.current, root = rootRef.current
    if (!canvas || !root) return
    const gl = canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" })
    if (!gl) { setSupported(false); return }
    const vs = shader(gl, gl.VERTEX_SHADER, vertexShader), fs = shader(gl, gl.FRAGMENT_SHADER, fragmentShader)
    if (!vs || !fs) { setSupported(false); return }
    const program = gl.createProgram()
    if (!program) { setSupported(false); return }
    gl.attachShader(program, vs); gl.attachShader(program, fs); gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { setSupported(false); return }
    gl.useProgram(program)
    const buffer = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,1,1]), gl.STATIC_DRAW)
    const position = gl.getAttribLocation(program, "a_position"); gl.enableVertexAttribArray(position); gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)
    const uniforms: Record<string, WebGLUniformLocation | null> = {}
    for (const name of ["u_resolution","u_drop","u_colorA","u_colorB","u_blendMode","u_sheen","u_contrast","u_saturation","u_grain","u_dropTime","u_dropActive","u_dropSize","u_introProgress","u_time","u_zoom","u_iterations","u_sampleGap","u_tangentForce","u_gradientForce","u_phase","u_colorRange","u_colorBias","u_brightness","u_pointer","u_cursorActive","u_cursorIntensity","u_background"]) uniforms[name] = gl.getUniformLocation(program, name)
    const colorCanvas=document.createElement("canvas"),colorCtx=colorCanvas.getContext("2d",{willReadFrequently:true})!;colorCanvas.width=colorCanvas.height=1;const colorVec=(value:string)=>{colorCtx.clearRect(0,0,1,1);colorCtx.fillStyle="#fff";colorCtx.fillStyle=value;colorCtx.fillRect(0,0,1,1);const d=colorCtx.getImageData(0,0,1,1).data;return[d[0]/255,d[1]/255,d[2]/255] as [number,number,number]}
    let w = 1, h = 1, elapsed = 0, last = 0, visible = true
    const resize = new ResizeObserver(([entry]) => { w = Math.max(1, entry.contentRect.width); h = Math.max(1, entry.contentRect.height); const ratio = Math.min(2, window.devicePixelRatio || 1); canvas.width = Math.round(w*ratio); canvas.height = Math.round(h*ratio); gl.viewport(0,0,canvas.width,canvas.height); cancelAnimationFrame(rafRef.current); renderRef.current?.(performance.now()) })
    resize.observe(root)
    const visibility = new IntersectionObserver(([entry]) => { visible=entry.isIntersecting; if(visible) start(); else cancelAnimationFrame(rafRef.current) })
    visibility.observe(root)
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    const render = (now: number) => {
      const o=config.current
      if (!o.paused && !reduced.matches && last) elapsed += Math.min(40,now-last)*.001*o.speed
      last=now
      gl.useProgram(program)
      gl.uniform2f(uniforms.u_resolution,w,h); gl.uniform1f(uniforms.u_time,elapsed)
      gl.uniform2f(uniforms.u_drop,drop.current.x,1-drop.current.y);gl.uniform3f(uniforms.u_colorA,...colorVec(o.colors[0]));gl.uniform3f(uniforms.u_colorB,...colorVec(o.colors[1]));gl.uniform1f(uniforms.u_blendMode,o.mode==="blend"?1:0);gl.uniform1f(uniforms.u_sheen,Math.max(0,Math.min(1,o.sheen)));gl.uniform1f(uniforms.u_contrast,Math.max(.1,Math.min(2,o.contrast)));gl.uniform1f(uniforms.u_saturation,Math.max(0,Math.min(2,o.saturation)));gl.uniform1f(uniforms.u_grain,Math.max(0,Math.min(.2,o.grain)));gl.uniform1f(uniforms.u_dropTime,drop.current.active?(now-drop.current.started)/1000:10);gl.uniform1f(uniforms.u_dropActive,drop.current.active?1:0);gl.uniform1f(uniforms.u_dropSize,Math.max(.02,Math.min(1,o.dropSize*.12)));gl.uniform1f(uniforms.u_introProgress,o.intro?(reduced.matches?1:Math.max(0,Math.min(1,(now-introAt.current)/900))):1)
      gl.uniform1f(uniforms.u_zoom,Math.max(.1,Math.min(30,o.zoom))); gl.uniform1i(uniforms.u_iterations,Math.max(1,Math.min(12,Math.round(o.mode==="blend"?o.detail:o.iterations))))
      gl.uniform1f(uniforms.u_sampleGap,Math.max(.002,Math.min(.5,o.sampleGap))); gl.uniform1f(uniforms.u_tangentForce,Math.max(0,Math.min(2,o.tangentForce))); gl.uniform1f(uniforms.u_gradientForce,Math.max(0,Math.min(1,o.gradientForce)))
      gl.uniform3f(uniforms.u_phase,o.colorPhaseR,o.colorPhaseG,o.colorPhaseB); gl.uniform1f(uniforms.u_colorRange,Math.max(0,Math.min(1,o.colorRange))); gl.uniform1f(uniforms.u_colorBias,Math.max(0,Math.min(1,o.colorBias))); gl.uniform1f(uniforms.u_brightness,Math.max(0,Math.min(3,o.brightness)))
      gl.uniform2f(uniforms.u_pointer,pointer.current.x,pointer.current.y); gl.uniform1f(uniforms.u_cursorActive,pointer.current.active&&o.cursorInteraction?1:0); gl.uniform1f(uniforms.u_cursorIntensity,Math.max(0,Math.min(3,o.cursorIntensity)))
      const hex=(config.current.backgroundColor||"#08090c").match(/^#([\da-f]{3}|[\da-f]{6})$/i)?.[1]||"08090c"
      const expanded=hex.length===3?hex.split("").map(c=>c+c).join(""):hex
      const rgb=[0,2,4].map(i=>parseInt(expanded.slice(i,i+2),16)/255)
      gl.uniform3f(uniforms.u_background,rgb[0],rgb[1],rgb[2])
      gl.drawArrays(gl.TRIANGLE_STRIP,0,4)
      if (!o.paused && !reduced.matches && visible) rafRef.current=requestAnimationFrame(render)
    }
    introAt.current=performance.now()
    renderRef.current=render
    function start(){cancelAnimationFrame(rafRef.current);rafRef.current=requestAnimationFrame(render)}
    const motion=()=>{if(reduced.matches){cancelAnimationFrame(rafRef.current);render(performance.now())}else start()}
    reduced.addEventListener("change",motion)
    if(!config.current.paused&&!reduced.matches)start();else render(performance.now())
    return ()=>{cancelAnimationFrame(rafRef.current);resize.disconnect();visibility.disconnect();reduced.removeEventListener("change",motion);renderRef.current=null;gl.deleteBuffer(buffer);gl.deleteProgram(program);gl.deleteShader(vs);gl.deleteShader(fs)}
  }, [])

  React.useEffect(() => { cancelAnimationFrame(rafRef.current); renderRef.current?.(performance.now()) }, [mode, colors[0], colors[1], sheen, contrast, saturation, grain, dropSize, detail, interactive, intro, paused, speed, zoom, iterations, sampleGap, tangentForce, gradientForce, colorPhaseR, colorPhaseG, colorPhaseB, colorRange, colorBias, brightness, backgroundColor, cursorInteraction, cursorIntensity])
  const move=(event:React.PointerEvent<HTMLDivElement>)=>{onPointerMove?.(event);if(event.pointerType==="touch")return;const r=event.currentTarget.getBoundingClientRect();pointer.current={x:(event.clientX-r.left)/r.width,y:1-(event.clientY-r.top)/r.height,active:true};cancelAnimationFrame(rafRef.current);renderRef.current?.(performance.now())}
  const leave=(event:React.PointerEvent<HTMLDivElement>)=>{onPointerLeave?.(event);pointer.current.active=false;cancelAnimationFrame(rafRef.current);renderRef.current?.(performance.now())}
  const click=(event:React.MouseEvent<HTMLDivElement>)=>{onClick?.(event);if(!interactive||event.defaultPrevented||mode!=="blend"||event.target instanceof HTMLElement&&event.target.closest("a,button,input,textarea,select"))return;const r=event.currentTarget.getBoundingClientRect();pulseRef.current.drop((event.clientX-r.left)/Math.max(1,r.width),(event.clientY-r.top)/Math.max(1,r.height))}
  return <div ref={rootRef} className={className} onPointerMove={move} onPointerLeave={leave} onClick={click} style={{position:"relative",width,height,minHeight:240,overflow:"hidden",isolation:"isolate",backgroundColor,opacity,...style}} {...props}>
    <canvas ref={canvasRef} aria-hidden="true" style={{position:"absolute",inset:0,width:"100%",height:"100%",display:"block",opacity:supported?1:0}} />
    {!supported&&<div aria-hidden="true" style={{position:"absolute",inset:0,background:mode==="blend"?`radial-gradient(ellipse at 50% 45%, ${colors[0]}, ${colors[1]} 42%, ${backgroundColor} 82%)`:"radial-gradient(ellipse at 58% 42%,#d9dce7 0%,#687080 9%,#191c25 34%,transparent 65%),conic-gradient(from 35deg at 50% 50%,#12141a,#858b9a,#181a21,#d6d8dd,#171920,#727987,#12141a)"}}/>}
    {children&&<div style={{position:"relative",zIndex:1,display:"grid",placeItems:"center",width:"100%",height:"100%",minHeight:"inherit"}}>{children}</div>}
  </div>})
