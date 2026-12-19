"use client"

import * as React from "react"

export interface ChromaWavesProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Draw the classic prismatic wave field or the smooth concentric Color Loops variant. */
  mode?: "waves" | "loops" | "minimal" | "liquid" | "shader" | "watercolor"
  /** Watercolor controls for a softly pooled, multi-octave pigment field. */
  watercolorColors?: readonly [string, string]
  watercolorScale?: number
  watercolorOctaves?: number
  watercolorPersistence?: number
  watercolorLacunarity?: number
  watercolorDriftSpeed?: number
  watercolorWarpSpeed?: number
  watercolorGain?: number
  watercolorSaturation?: number
  watercolorBrightness?: number
  watercolorCursorIntensity?: number
  watercolorOpacity?: number
  /** Shader Waves controls for layered horizontal flow bands. */
  shaderColors?: readonly string[]
  shaderScale?: number
  shaderDistortion?: number
  shaderCurve?: number
  shaderContrast?: number
  shaderRotation?: number
  shaderOffsetX?: number
  shaderOffsetY?: number
  shaderBrightness?: number
  shaderFrequency?: number
  shaderComplexity?: number
  shaderIntensity?: number
  shaderTransparent?: boolean
  shaderBackgroundColor?: string
  /** Radial Liquid controls for layered, distorted rings with refraction edges. */
  liquidColors?: readonly [string, string, string]
  liquidIterations?: number
  liquidPosition?: "center" | "top" | "bottom" | "left" | "right"
  liquidOpacity?: number
  liquidWaveSize?: number
  liquidEdgeSoftness?: number
  liquidScale?: number
  liquidDistortionType?: "lava" | "plasma"
  liquidDistortionScale?: number
  liquidChromaShift?: number
  liquidRefractionStrength?: number
  liquidEdgeWidth?: number
  liquidWaveSpeed?: number
  liquidWaveFrequency?: number
  liquidFresnelIntensity?: number
  liquidEdgeHighlight?: number
  /** Minimal Ripple controls used by the restrained concentric ring mode. */
  rippleSpeed?: number
  rippleFrequency?: number
  rippleThickness?: number
  rippleSoftness?: number
  rippleRadius?: number
  rippleFade?: number
  rippleDecay?: number
  rippleGain?: number
  rippleContrast?: number
  ripplePulse?: number
  ripplePulseRate?: number
  rippleGrain?: number
  rippleGrainSize?: number
  rippleGrainRate?: number
  rippleHotColor?: string
  cursorFollow?: number
  /** Paired colors cycled around the rings in loops mode. */
  loopColors?: readonly [string, string]
  /** Normalized center position for loops mode. */
  centerX?: number
  centerY?: number
  /** Number of loops visible between the center and farthest corner. */
  ringCount?: number
  /** Ring body width relative to the gap between rings. */
  ringWidth?: number
  /** Soft halo strength in loops mode. */
  glow?: number
  /** Ring-edge breakup in loops mode. */
  interference?: number
  /** Edge gathering and dimming in loops mode. */
  depth?: number
  /** Brightness from zero to one in loops mode. */
  intensity?: number
  /** Hover speed and brightness response in loops mode. */
  hoverStrength?: number
  /** Click pulse strength in loops mode. */
  pulseStrength?: number
  /** Rush outward on mount in loops mode. */
  intro?: boolean
  color?: string
  glowColor?: string
  backgroundColor?: string
  speed?: number
  waveFrequency?: number
  waveAmplitude?: number
  distortion?: number
  chromaShift?: number
  noiseLevel?: number
  flatness?: number
  opacity?: number
  theme?: "auto" | "light" | "dark"
  cursorInteraction?: boolean
  cursorStrength?: number
  cursorRadius?: number
  paused?: boolean
  quality?: "low" | "medium" | "high"
  adaptiveQuality?: boolean
  dpr?: number
  width?: number | string
  height?: number | string
  children?: React.ReactNode
}

const wcHash = (x:number,y:number) => { const v=Math.sin(x*127.1+y*311.7)*43758.5453; return v-Math.floor(v) }
const wcNoise = (x:number,y:number) => { const ix=Math.floor(x),iy=Math.floor(y),fx=x-ix,fy=y-iy,sx=fx*fx*(3-2*fx),sy=fy*fy*(3-2*fy),a=wcHash(ix,iy),b=wcHash(ix+1,iy),c=wcHash(ix,iy+1),d=wcHash(ix+1,iy+1); return (a+(b-a)*sx)+((c+(d-c)*sx)-(a+(b-a)*sx))*sy }
const wcFbm = (x:number,y:number,octaves:number,persistence:number,lacunarity:number) => { let sum=0,amp=.5,norm=0,freq=1; for(let i=0;i<octaves;i++){sum+=wcNoise(x*freq,y*freq)*amp;norm+=amp;amp*=persistence;freq*=lacunarity} return sum/Math.max(.001,norm) }
const wcColor = (value:string) => { const m=value.match(/^#([\da-f]{3}|[\da-f]{6})$/i);if(!m)return [128,128,128];let h=m[1];if(h.length===3)h=h.split('').map(c=>c+c).join('');return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)] }

/** A radial wave field with prismatic fringes, procedural distortion and pointer lensing. */
export function ChromaWaves({
  mode = "waves", watercolorColors = ["#f973a4", "#6578ef"], watercolorScale = .6, watercolorOctaves = 6, watercolorPersistence = .6, watercolorLacunarity = 2.4, watercolorDriftSpeed = .04, watercolorWarpSpeed = .08, watercolorGain = 1, watercolorSaturation = 1, watercolorBrightness = .15, watercolorCursorIntensity = 1, watercolorOpacity = 1, shaderColors = ["#5227ff", "#7548ff", "#9a68ff", "#c88cff", "#6f7cff", "#39b9ff", "#7be7ed", "#161522"], shaderFrequency = .9, shaderComplexity = .55, shaderIntensity = .72, shaderScale = 2, shaderDistortion = 1, shaderCurve = 1, shaderContrast = 1, shaderRotation = 0, shaderOffsetX = 0, shaderOffsetY = 0, shaderBrightness = 1, shaderTransparent = true, shaderBackgroundColor = "#0a0a0a", liquidColors = ["#ffffff", "#5d7187", "#09111f"], liquidIterations = 4, liquidPosition = "bottom", liquidOpacity = 1, liquidWaveSize = 5, liquidEdgeSoftness = .08, liquidScale = 1.1, liquidDistortionType = "plasma", liquidDistortionScale = .2, liquidChromaShift = 0, liquidRefractionStrength = 1, liquidEdgeWidth = .5, liquidWaveSpeed = 1.5, liquidWaveFrequency = 10, liquidFresnelIntensity = .5, liquidEdgeHighlight = .5, rippleSpeed = 4, rippleFrequency = 26, rippleThickness = .07, rippleSoftness = .02, rippleRadius = .95, rippleFade = .05, rippleDecay = .8, rippleGain = 1.3, rippleContrast = 1, ripplePulse = .15, ripplePulseRate = .6, rippleGrain = .05, rippleGrainSize = 1, rippleGrainRate = 24, rippleHotColor = "#a5f3fc", cursorFollow = .9, loopColors = ["#5227ff", "#ff9ffc"], centerX = .5, centerY = .5,
  ringCount = 7, ringWidth = .85, glow: loopGlow = 1, interference = .3, depth = .6,
  intensity = .5, hoverStrength = 1, pulseStrength = 1, intro = true,
  color, glowColor, backgroundColor = "transparent", speed = .5, waveFrequency = .2, waveAmplitude = .3,
  distortion = 1.5, chromaShift = .25, noiseLevel = .1, flatness = 1, opacity = 1, theme = "auto",
  cursorInteraction = true, cursorStrength = 1, cursorRadius = 200, paused = false, quality = "high",
  adaptiveQuality = true, dpr = 2, width = "100%", height = "100%", className, style, children,
  onPointerMove, onPointerLeave, onPointerDown, onPointerUp, ...props
}: ChromaWavesProps) {
  const host = React.useRef<HTMLDivElement>(null), canvas = React.useRef<HTMLCanvasElement>(null)
  const watercolorCanvas = React.useRef<HTMLCanvasElement|null>(null)
  const pointer = React.useRef({x:0,y:0,active:false,down:false})
  const pulses = React.useRef<number[]>([])
  const animationTime = React.useRef(0)
  const redraw = React.useRef<null | (() => void)>(null)
  React.useEffect(()=>{
    const root=host.current,surface=canvas.current,ctx=surface?.getContext("2d");if(!root||!surface||!ctx)return
    const motion=window.matchMedia("(prefers-reduced-motion: reduce)");let visible=true,frame=0,last=0,elapsed=motion.matches?1100:0,w=1,h=1,scale=quality==="low"?.5:quality==="medium"?.75:1,ratio=1,fpsWindow=0,frames=0
    const light=theme==="light"||(theme==="auto"&&window.matchMedia("(prefers-color-scheme: light)").matches)
    const main=color??(light?"#ffffff":"#f3edff"),glow=glowColor??(light?"#9d7cff":"#7c4dff"),bg=backgroundColor==="theme"?(light?"#ddd5f6":"#151023"):backgroundColor
    const resize=()=>{const r=root.getBoundingClientRect();w=Math.max(1,r.width);h=Math.max(1,r.height);ratio=Math.min(3,window.devicePixelRatio||1,dpr)*scale;surface.width=Math.round(w*ratio);surface.height=Math.round(h*ratio);ctx.setTransform(ratio,0,0,ratio,0,0);draw(elapsed)}
    const draw=(time:number)=>{
      animationTime.current=time
      ctx.clearRect(0,0,w,h);if(bg!=="transparent"){ctx.fillStyle=bg;ctx.fillRect(0,0,w,h)}
      if(mode==="liquid"){
        const ptr=pointer.current,position=liquidPosition,baseX=position==="left"?.18:position==="right"?.82:.5,baseY=position==="top"?.18:position==="bottom"?.82:.5,follow=cursorInteraction&&ptr.active?Math.max(0,Math.min(1,cursorStrength))*.16:0,cx=w*(baseX+(ptr.active?(ptr.x/w-.5)*follow:0)),cy=h*(baseY+(ptr.active?(ptr.y/h-.5)*follow:0)),extent=Math.min(w,h)*.48*Math.max(.1,Math.min(5,liquidScale)),layers=Math.max(1,Math.min(5,Math.round(liquidIterations))),phase=time*.001*Math.max(0,liquidWaveSpeed),freq=Math.max(1,Math.min(30,liquidWaveFrequency)),amp=Math.max(.1,Math.min(5,liquidWaveSize))*Math.max(0,Math.min(10,liquidDistortionScale))*extent*.035
        ctx.save();ctx.globalCompositeOperation=light?"multiply":"screen"
        for(let layer=layers-1;layer>=0;layer--){const base=extent*(.48+layer*.19),alpha=Math.max(0,Math.min(1,opacity*liquidOpacity*(1-layer/layers*.42))),grad=ctx.createRadialGradient(cx-base*.25,cy-base*.3,base*.04,cx,cy,base*1.45);grad.addColorStop(0,liquidColors[0]);grad.addColorStop(.5,liquidColors[1]);grad.addColorStop(1,liquidColors[2]);ctx.beginPath();const points=144
          for(let j=0;j<=points;j++){const a=j/points*Math.PI*2,n1=Math.sin(a*freq+phase+layer*.9),n2=Math.sin(a*(liquidDistortionType==="lava"?freq*.47:freq*1.7)-phase*.7+layer*1.3),rad=base+amp*(n1+n2*.42),x=cx+Math.cos(a)*rad,y=cy+Math.sin(a)*rad;if(j===0)ctx.moveTo(x,y);else ctx.lineTo(x,y)}ctx.closePath();ctx.globalAlpha=alpha;ctx.fillStyle=grad;ctx.shadowColor=liquidColors[0];ctx.shadowBlur=Math.max(0,liquidEdgeSoftness)*Math.min(56,base*.35);ctx.fill();ctx.shadowBlur=0
          ctx.lineWidth=Math.max(.7,liquidEdgeWidth*4);ctx.strokeStyle=liquidColors[0];ctx.globalAlpha=alpha*Math.min(1,liquidFresnelIntensity);ctx.stroke()
          if(liquidEdgeHighlight>0){ctx.globalAlpha=alpha*Math.min(1,liquidEdgeHighlight);ctx.lineWidth=Math.max(.6,liquidEdgeHighlight*1.8);ctx.strokeStyle=light?"#273343":"#f6fbff";ctx.stroke()}
          if(liquidChromaShift>0){ctx.save();ctx.translate(liquidChromaShift*2,0);ctx.globalAlpha=alpha*Math.min(.6,liquidChromaShift);ctx.lineWidth=1;ctx.strokeStyle="#54e5ff";ctx.stroke();ctx.restore()}
          const shimmer=liquidRefractionStrength*Math.max(0,liquidEdgeWidth);ctx.globalAlpha=alpha*Math.min(.35,shimmer*.025);ctx.strokeStyle=liquidColors[0];ctx.lineWidth=Math.max(1,base*.018);ctx.stroke()
        }
        ctx.restore();return
      }
      if(mode==="shader"){
        const ptr=pointer.current,phase=time*.001*Math.max(0,speed),frequency=Math.max(.15,Math.min(4,shaderFrequency))*Math.max(.25,Math.min(5,shaderScale)),complexity=Math.max(0,Math.min(1,shaderComplexity)),strength=Math.max(0,Math.min(2,shaderIntensity))*Math.max(0,Math.min(4,shaderDistortion)),curve=Math.max(.1,Math.min(4,shaderCurve)),contrast=Math.max(.1,Math.min(4,shaderContrast)),brightness=Math.max(0,Math.min(3,shaderBrightness)),bands=Math.max(3,Math.min(12,Math.round(4+complexity*7))),pointerLift=cursorInteraction&&ptr.active?Math.max(0,Math.min(1,cursorStrength))*Math.max(0,1-Math.abs(ptr.y-h*.5)/Math.max(1,h))*.08*h:0,palette=shaderColors.length>1?shaderColors:["#5227ff","#0a0a0a"],angle=shaderRotation*Math.PI/180,offsetX=Math.max(-2,Math.min(2,shaderOffsetX)),offsetY=Math.max(-2,Math.min(2,shaderOffsetY))
        if(!shaderTransparent){ctx.fillStyle=shaderBackgroundColor;ctx.fillRect(0,0,w,h)}
        ctx.save();ctx.globalCompositeOperation=light?"multiply":"screen"
        for(let band=0;band<bands;band++){
          const baseY=h*((band+1)/(bands+1)+offsetY*.16),amplitude=h*(.035+strength*.028),gradient=ctx.createLinearGradient(0,baseY-amplitude*2,w,baseY+amplitude*2)
          palette.forEach((tone,index)=>gradient.addColorStop(index/(palette.length-1),tone))
          ctx.beginPath();const samples=Math.max(36,Math.min(180,Math.round(w/5)))
          for(let i=0;i<=samples;i++){const x=w*i/samples,unit=(x/Math.max(1,w)+offsetX*.2)*Math.cos(angle)+(baseY/Math.max(1,h)-.5)*Math.sin(angle),slow=Math.sin(unit*Math.PI*2*frequency+phase*.65*curve+band*.57),fast=Math.sin(unit*Math.PI*2*(frequency*2.1+complexity)+phase*1.15-band*.83),detail=Math.sin(unit*Math.PI*2*(frequency*3.7+complexity*3)-phase*.48+band*1.7),y=baseY+(slow*.63+fast*.25+detail*.12)*amplitude+pointerLift*(.5+Math.sin(unit*5+phase+band)*.5);if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y)}
          ctx.lineTo(w,h);ctx.lineTo(0,h);ctx.closePath();ctx.globalAlpha=Math.max(.02,Math.min(.28,opacity*brightness*(.08+strength*.055)*Math.pow(1-band/bands,1/contrast)));ctx.fillStyle=gradient;ctx.fill()
          ctx.globalAlpha=Math.max(.08,Math.min(.84,opacity*brightness*(.28+strength*.2)*Math.pow(1-band/bands,1/contrast)));ctx.strokeStyle=gradient;ctx.lineWidth=Math.max(.7,Math.min(2.5,1+strength*.5));ctx.shadowColor=palette[band%palette.length];ctx.shadowBlur=Math.min(22,amplitude*.22);ctx.stroke();ctx.shadowBlur=0
        }
        ctx.restore();return
      }
      if(mode==="watercolor"){
        const ptr=pointer.current,ow=128,oh=96,off=watercolorCanvas.current??(watercolorCanvas.current=document.createElement("canvas"));off.width=ow;off.height=oh
        const ox=off.getContext("2d");if(!ox)return
        const image=ox.createImageData(ow,oh),a=wcColor(watercolorColors[0]),b=wcColor(watercolorColors[1]),scale=Math.max(.08,Math.min(5,watercolorScale)),octaves=Math.max(1,Math.min(8,Math.round(watercolorOctaves))),persistence=Math.max(.1,Math.min(1,watercolorPersistence)),lacunarity=Math.max(1,Math.min(4,watercolorLacunarity)),phase=time*.001*Math.max(0,speed),mx=cursorInteraction&&ptr.active?(ptr.x/w-.5)*watercolorCursorIntensity*.35:0,my=cursorInteraction&&ptr.active?(ptr.y/h-.5)*watercolorCursorIntensity*.35:0
        for(let y=0;y<oh;y++)for(let x=0;x<ow;x++){
          const u=x/ow*scale+mx,v=y/oh*scale+my,warp=wcFbm(u+phase*watercolorDriftSpeed,v-phase*watercolorDriftSpeed,Math.min(4,octaves),persistence,lacunarity),warp2=wcFbm(u+warp*2+phase*watercolorWarpSpeed,v-warp*2,Math.min(4,octaves),persistence,lacunarity),field=wcFbm(u+warp2*1.4+phase*watercolorDriftSpeed,v+warp*1.4,octaves,persistence,lacunarity),t=Math.max(0,Math.min(1,(field-.22)*1.75)),edge=Math.exp(-Math.abs(field-.52)*42)*.12,gain=Math.max(0,Math.min(3,watercolorGain)),bright=watercolorBrightness,grain=(wcHash(x+Math.floor(phase*8),y)-.5)*.035
          const i=(y*ow+x)*4;for(let c=0;c<3;c++){const mixed=(a[c]*(1-t)+b[c]*t),luma=(a[0]*(1-t)+b[0]*t)*.299+(a[1]*(1-t)+b[1]*t)*.587+(a[2]*(1-t)+b[2]*t)*.114,sat=Math.max(0,Math.min(2,watercolorSaturation));image.data[i+c]=Math.max(0,Math.min(255,(luma+(mixed-luma)*sat+grain*255-edge*52+bright*255)*gain))}image.data[i+3]=Math.round(255*Math.max(0,Math.min(1,opacity*watercolorOpacity)))}
        ox.putImageData(image,0,0);ctx.save();ctx.imageSmoothingEnabled=true;ctx.drawImage(off,0,0,w,h);ctx.restore();return
      }
      if(mode==="minimal"){
        const ptr=pointer.current,follow=Math.max(0,Math.min(1,cursorFollow)),cx=w*(.5+(ptr.active&&cursorInteraction?(ptr.x/w-.5)*follow:0)),cy=h*(.5+(ptr.active&&cursorInteraction?(ptr.y/h-.5)*follow:0)),maxR=Math.max(1,Math.min(w,h)*Math.max(.05,Math.min(1,rippleRadius))),count=Math.max(2,Math.min(80,Math.round(rippleFrequency))),phase=(time*.001*Math.max(0,rippleSpeed))%1,pulse=1+Math.sin(time*.001*ripplePulseRate*Math.PI*2)*Math.max(0,Math.min(.9,ripplePulse)),grainTick=Math.floor(time/1000*Math.max(0,rippleGrainRate)),baseColor=color??(light?"#17202b":"#0e7490"),hot=color?glowColor??rippleHotColor:rippleHotColor
        ctx.save();ctx.globalCompositeOperation=light?"multiply":"screen"
        for(let i=0;i<count;i++){
          const progress=(i/count+phase)%1,radius=progress*maxR,edge=radius/Math.max(1,maxR),fadeStart=Math.max(0,Math.min(.95,rippleFade)),fade=Math.max(0,Math.min(1,(1-edge)/Math.max(.001,1-fadeStart))),distance=Math.pow(Math.max(.02,1-edge),Math.max(0,rippleDecay)),contrast=Math.pow(Math.max(.02,Math.min(1,1-progress)),Math.max(.1,rippleContrast)),alpha=Math.max(0,Math.min(1,opacity*rippleGain*Math.max(.01,rippleThickness)*distance*contrast*fade*pulse))
          if(radius<1||alpha<.005)continue
          const colorMix=Math.min(1,Math.max(0,1-Math.abs(progress-.5)*2)),band=Math.max(.65,maxR/count*Math.max(.02,rippleThickness*.4)),soft=Math.max(.2,maxR*Math.max(0,Math.min(.15,rippleSoftness))*.22)
          ctx.globalAlpha=alpha;ctx.strokeStyle=baseColor;ctx.lineWidth=band+soft;ctx.shadowBlur=soft;ctx.shadowColor=hot;ctx.beginPath();ctx.arc(cx,cy,radius,0,Math.PI*2);ctx.stroke();ctx.globalAlpha=alpha*(.35+.65*colorMix);ctx.strokeStyle=hot;ctx.lineWidth=band;ctx.shadowBlur=0;ctx.beginPath();ctx.arc(cx,cy,radius,0,Math.PI*2);ctx.stroke()
        }
        ctx.restore()
        const grainAmount=Math.min(1800,Math.round(w*h*.0008*Math.max(0,rippleGrain))),grainAlpha=Math.min(.16,Math.max(0,rippleGrain)*.14);if(grainAmount>0){ctx.fillStyle=light?"#13212a":"#ffffff";ctx.globalAlpha=grainAlpha;for(let i=0;i<grainAmount;i++){const x=((i*7919+grainTick*37)%997)/997*w,y=((i*3571+grainTick*73)%991)/991*h;ctx.fillRect(x,y,Math.max(.5,rippleGrainSize),Math.max(.5,rippleGrainSize))}ctx.globalAlpha=1}
        return
      }
      if(mode==="loops"){
        const cx=w*Math.max(0,Math.min(1,centerX)),cy=h*Math.max(0,Math.min(1,centerY)),maxR=Math.max(1,Math.hypot(Math.max(cx,w-cx),Math.max(cy,h-cy))),count=Math.max(2,Math.min(24,Math.round(ringCount))),gap=maxR/count,hover=pointer.current.active&&cursorInteraction?Math.max(0,hoverStrength):0,phase=(time*.001*Math.max(0,speed)*(1+hover*.35))%1,settle=intro?Math.min(1,Math.max(0,time/850)):1,ptr=pointer.current
        ctx.save();ctx.globalCompositeOperation=light?"multiply":"screen";ctx.lineCap="round"
        for(let i=0;i<count;i++){
          const outward=((i/count+phase)%1)*maxR*settle,radius=Math.max(0,outward),edge=Math.max(0,1-radius/maxR),edgeFactor=1-Math.max(0,Math.min(.95,depth))*(1-edge),alpha=Math.max(0,Math.min(1,opacity*intensity*edgeFactor*(.4+.6*edge)*(1+hover*.2))),width=Math.max(.65,gap*Math.max(.06,Math.min(1.4,ringWidth))*(.48+.52*edgeFactor))
          if(radius<1)continue
          const grad=ctx.createLinearGradient(cx-radius,cy,cx+radius,cy);grad.addColorStop(0,loopColors[0]);grad.addColorStop(.5,loopColors[1]);grad.addColorStop(1,loopColors[0]);ctx.strokeStyle=grad;ctx.lineWidth=width;ctx.globalAlpha=alpha
          ctx.shadowColor=loopColors[i%2];ctx.shadowBlur=Math.max(0,loopGlow)*Math.min(30,gap*.28)
          ctx.beginPath();const steps=128;for(let j=0;j<=steps;j++){const a=j/steps*Math.PI*2,warp=Math.sin(a*5-time*.001*speed+i*.55)*Math.max(0,interference)*Math.min(8,gap*.04),r=radius+warp,x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;if(j===0)ctx.moveTo(x,y);else ctx.lineTo(x,y)}ctx.closePath();ctx.stroke()
        }
        ctx.shadowBlur=0
        const now=time;const active=pulses.current.filter(start=>now-start<1300);pulses.current=active
        for(const start of active){const age=Math.max(0,now-start),progress=Math.min(1,age/1300),radius=progress*maxR,alpha=(1-progress)*Math.max(0,Math.min(2,pulseStrength))*Math.max(.08,intensity);ctx.beginPath();ctx.arc(cx,cy,radius,0,Math.PI*2);ctx.globalAlpha=alpha;ctx.strokeStyle=progress<.5?loopColors[0]:loopColors[1];ctx.lineWidth=Math.max(1,gap*.12*(1-progress*.7));ctx.stroke()}
        ctx.restore();return
      }
      const cx=w*.5,cy=h*.5,base=Math.min(w,h)*.1,freq=Math.max(.1,Math.min(10,waveFrequency)),amp=Math.max(.1,Math.min(5,waveAmplitude)),bands=Math.max(6,Math.min(36,Math.ceil(freq*18))),ptr=pointer.current
      const influence=cursorInteraction&&ptr.active?Math.max(0,1-Math.hypot(ptr.x-cx,ptr.y-cy)/Math.max(20,cursorRadius)):0
      const strength=cursorStrength*(ptr.down?1.3:1),phase=time*.001*speed
      const path=(ring:number,offset:number)=>{ctx.beginPath();const points=96;for(let i=0;i<=points;i++){const a=i/points*Math.PI*2;const ripple=Math.sin(ring*freq*.48-phase*1.3+Math.sin(a*3+phase)*distortion)*base*amp;const lens=influence*strength*Math.exp(-Math.hypot(cx+Math.cos(a)*(base*ring)-ptr.x,cy+Math.sin(a)*(base*ring)-ptr.y)/Math.max(1,cursorRadius))*(base*.42);const wobble=Math.sin(a*7+phase*1.5+ring)*distortion*base*.025;const radius=base*(ring+1)+ripple+wobble+lens;const x=cx+Math.cos(a)*radius+Math.cos(a)*offset,y=cy+Math.sin(a)*radius+Math.sin(a)*offset; if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y)}ctx.closePath()}
      ctx.save();ctx.globalCompositeOperation=light?"multiply":"screen";ctx.lineWidth=Math.max(.8,base*.035*(1+flatness*.2));
      for(let ring=0;ring<bands;ring++){const alpha=Math.max(.02,Math.min(.6,(1-ring/bands)*.24*opacity));ctx.globalAlpha=alpha;path(ring,chromaShift*base*.12);ctx.strokeStyle=`${glow}`;ctx.stroke();if(chromaShift>0){ctx.globalAlpha=alpha*chromaShift;path(ring,-chromaShift*base*.12);ctx.strokeStyle=light?"#fb51b7":"#42e9ff";ctx.stroke()}ctx.globalAlpha=alpha;path(ring,0);const grad=ctx.createRadialGradient(cx,cy,base*ring,cx,cy,base*(ring+1.5));grad.addColorStop(0,"transparent");grad.addColorStop(.65,main);grad.addColorStop(1,glow);ctx.strokeStyle=grad;ctx.stroke()}
      ctx.restore();if(noiseLevel>0){ctx.globalAlpha=Math.min(.09,noiseLevel*.09);ctx.fillStyle=light?"#1b1430":"#fff";const count=Math.min(1400,Math.round(w*h*.0015*noiseLevel));for(let i=0;i<count;i++){const x=((i*7919+Math.floor(time*.1)*37)%997)/997*w,y=((i*3571+Math.floor(time*.1)*73)%991)/991*h;ctx.fillRect(x,y,.7,.7)}ctx.globalAlpha=1}
    }
    redraw.current=()=>draw(elapsed)
    const tick=(now:number)=>{if(last)elapsed+=Math.min(48,now-last);last=now;draw(elapsed);frames++;if(now-fpsWindow>1800){if(adaptiveQuality&&frames<35&&scale>.5){scale=Math.max(.5,scale-.25);resize()}else if(adaptiveQuality&&frames>100&&scale<(quality==="high"?1:quality==="medium"?.75:.5)){scale=Math.min(quality==="high"?1:.75,scale+.25);resize()}fpsWindow=now;frames=0}frame=visible&&!paused&&!motion.matches?requestAnimationFrame(tick):0}
    const observer=new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible&&!paused&&!motion.matches&&!frame)frame=requestAnimationFrame(tick);else if(!visible&&frame){cancelAnimationFrame(frame);frame=0}}),ro=new ResizeObserver(resize);observer.observe(root);ro.observe(root);resize();if(!paused&&!motion.matches)frame=requestAnimationFrame(tick)
    const change=()=>{if(motion.matches&&frame){cancelAnimationFrame(frame);frame=0;draw(elapsed)}else if(!motion.matches&&visible&&!paused&&!frame)frame=requestAnimationFrame(tick)};motion.addEventListener("change",change)
    return()=>{observer.disconnect();ro.disconnect();motion.removeEventListener("change",change);if(frame)cancelAnimationFrame(frame);redraw.current=null}
  },[mode,watercolorColors[0],watercolorColors[1],watercolorScale,watercolorOctaves,watercolorPersistence,watercolorLacunarity,watercolorDriftSpeed,watercolorWarpSpeed,watercolorGain,watercolorSaturation,watercolorBrightness,watercolorCursorIntensity,watercolorOpacity,shaderColors.join("|"),shaderFrequency,shaderComplexity,shaderIntensity,shaderScale,shaderDistortion,shaderCurve,shaderContrast,shaderRotation,shaderOffsetX,shaderOffsetY,shaderBrightness,shaderTransparent,shaderBackgroundColor,liquidColors[0],liquidColors[1],liquidColors[2],liquidIterations,liquidPosition,liquidOpacity,liquidWaveSize,liquidEdgeSoftness,liquidScale,liquidDistortionType,liquidDistortionScale,liquidChromaShift,liquidRefractionStrength,liquidEdgeWidth,liquidWaveSpeed,liquidWaveFrequency,liquidFresnelIntensity,liquidEdgeHighlight,rippleSpeed,rippleFrequency,rippleThickness,rippleSoftness,rippleRadius,rippleFade,rippleDecay,rippleGain,rippleContrast,ripplePulse,ripplePulseRate,rippleGrain,rippleGrainSize,rippleGrainRate,rippleHotColor,cursorFollow,loopColors[0],loopColors[1],centerX,centerY,ringCount,ringWidth,loopGlow,interference,depth,intensity,hoverStrength,pulseStrength,intro,color,glowColor,backgroundColor,speed,waveFrequency,waveAmplitude,distortion,chromaShift,noiseLevel,flatness,opacity,theme,cursorInteraction,cursorStrength,cursorRadius,paused,quality,adaptiveQuality,dpr])
  const move=(e:React.PointerEvent<HTMLDivElement>)=>{onPointerMove?.(e);if(e.pointerType==="touch")return;const r=e.currentTarget.getBoundingClientRect();pointer.current={...pointer.current,x:e.clientX-r.left,y:e.clientY-r.top,active:true};redraw.current?.()}
  const leave=(e:React.PointerEvent<HTMLDivElement>)=>{onPointerLeave?.(e);pointer.current.active=false;pointer.current.down=false;redraw.current?.()}
  const down=(e:React.PointerEvent<HTMLDivElement>)=>{onPointerDown?.(e);pointer.current.down=true;if(mode==="loops"&&cursorInteraction&&pulseStrength>0)pulses.current.push(animationTime.current);redraw.current?.()}
  const up=(e:React.PointerEvent<HTMLDivElement>)=>{onPointerUp?.(e);pointer.current.down=false;redraw.current?.()}
  return <div ref={host} className={["velocity-chroma-waves",className].filter(Boolean).join(" ")} onPointerMove={move} onPointerLeave={leave} onPointerDown={down} onPointerUp={up} style={{width,height,opacity,...style}} {...props}><canvas ref={canvas} aria-hidden="true"/><div className="velocity-chroma-waves__content">{children}</div><style>{`.velocity-chroma-waves{position:relative;display:block;min-height:260px;overflow:hidden;isolation:isolate;touch-action:pan-y}.velocity-chroma-waves>canvas{position:absolute;inset:0;width:100%;height:100%;display:block}.velocity-chroma-waves__content{position:relative;z-index:1;display:grid;place-items:center;min-height:inherit;pointer-events:none}.velocity-chroma-waves__content>*{pointer-events:auto}`}</style></div>
}
