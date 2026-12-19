"use client"

import * as React from "react"

export interface MomentumSwirlProps extends React.HTMLAttributes<HTMLDivElement> {
  width?: number | string; height?: number | string; swirlColor?: string; glowColor?: string; backgroundColor?: string
  arms?: number; speed?: number; direction?: 1 | -1; zoom?: number; layers?: number; layerStep?: number; twist?: number
  lineWeight?: number; gamma?: number; armContrast?: number; softness?: number; brightness?: number; bloom?: number
  glowStrength?: number; glowRadius?: number; vignetteStart?: number; vignetteEnd?: number; opacity?: number
  interactive?: boolean; spinStrength?: number; friction?: number; windup?: number; intro?: boolean; paused?: boolean; dpr?: number
  children?: React.ReactNode
}

export interface MomentumSwirlHandle { spin(strength?: number): void; replay(): void }

/** A responsive Canvas2D spiral light sculpture with pointer-driven momentum. */
export const MomentumSwirl = React.forwardRef<MomentumSwirlHandle, MomentumSwirlProps>(function MomentumSwirl({
  width = "100%", height = "100%", swirlColor = "#ff6b35", glowColor = "#ffe2b0", backgroundColor = "transparent",
  arms = 4, speed = 1, direction = 1, zoom = .32, layers = 20, layerStep = .13, twist = .05, lineWeight = 1,
  gamma = 1, armContrast = 1, softness = .5, brightness = 1, bloom = .6, glowStrength = .05, glowRadius = .05,
  vignetteStart = 0, vignetteEnd = .47, opacity = 1, interactive = true, spinStrength = 1, friction = 1, windup = 1,
  intro = true, paused = false, dpr = 2, children, className, style, onPointerDown, onPointerMove, onPointerUp, ...props
}, forwardedRef) {
  const host = React.useRef<HTMLDivElement>(null), canvas = React.useRef<HTMLCanvasElement>(null)
  const motion = React.useRef({ angle: 0, velocity: 0, pointer: -1, downX: 0, previousX: 0, moved: false })
  const [replaySeed, setReplaySeed] = React.useState(0)
  React.useImperativeHandle(forwardedRef, () => ({ spin: (strength = 1) => { motion.current.velocity += strength * spinStrength * .001 }, replay: () => setReplaySeed(value => value + 1) }), [spinStrength])
  const safe = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value))
  React.useEffect(() => {
    const root = host.current, surface = canvas.current, ctx = surface?.getContext("2d")
    if (!root || !surface || !ctx) return
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    let frame = 0, visible = true, last = 0, elapsed = reduced.matches ? 950 : 0, w = 1, h = 1, ratio = 1
    const resize = () => { const rect = root.getBoundingClientRect(); w = Math.max(1, rect.width); h = Math.max(1, rect.height); ratio = Math.min(3, window.devicePixelRatio || 1, Math.max(.5, dpr)); surface.width = Math.round(w * ratio); surface.height = Math.round(h * ratio); ctx.setTransform(ratio,0,0,ratio,0,0); draw(elapsed) }
    const draw = (time: number) => {
      ctx.clearRect(0, 0, w, h)
      if (backgroundColor !== "transparent") { ctx.fillStyle = backgroundColor; ctx.fillRect(0,0,w,h) }
      const state = motion.current, cx = w / 2, cy = h / 2, radius = Math.min(w,h) * safe(1.02 - zoom * .7, .18, 1.2), armCount = Math.round(safe(arms,3,8)), depth = Math.round(safe(layers,1,30)), phase = (time * .001 * speed * direction + state.angle) + replaySeed * .02
      const momentum = state.velocity * safe(windup,0,4), layerTwist = twist * (1 + momentum)
      ctx.save(); ctx.globalCompositeOperation = backgroundColor === "transparent" ? "screen" : "source-over"; ctx.lineCap = "round"; ctx.lineJoin = "round"
      for (let arm=0; arm<armCount; arm++) {
        for (let layer=depth-1; layer>=0; layer--) {
          const inset = layer * safe(layerStep, .01, .5), scale = Math.max(.025,1 - inset), alpha = opacity * brightness * Math.pow(Math.max(.03,1-layer/depth),1/safe(gamma,.2,4)) * safe(armContrast,.05,3) / Math.max(1,Math.sqrt(depth)*.42)
          ctx.beginPath(); const samples = Math.max(80,Math.min(320,Math.round(radius*.8)))
          for(let i=0;i<=samples;i++) { const t=i/samples, r=radius*t*scale, a=phase + arm*Math.PI*2/armCount + t*(Math.PI*2*safe(twist*depth + layerTwist*depth,.2,24)) + layer*safe(layerStep,.01,.5)*5; const x=cx+Math.cos(a)*r, y=cy+Math.sin(a)*r; if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y) }
          const gradient=ctx.createLinearGradient(cx-radius,cy-radius,cx+radius,cy+radius);gradient.addColorStop(0,swirlColor);gradient.addColorStop(.58,glowColor);gradient.addColorStop(1,swirlColor)
          ctx.globalAlpha=safe(alpha,0,1);ctx.strokeStyle=gradient;ctx.lineWidth=safe(lineWeight,0.2,5)*(1-layer/depth*.45);ctx.shadowColor=glowColor;ctx.shadowBlur=safe(softness,0,2)*10 + safe(bloom,0,2)*7;ctx.stroke()
        }
      }
      const core=ctx.createRadialGradient(cx,cy,0,cx,cy,Math.max(1,Math.min(w,h)*safe(glowRadius,.005,.4)));core.addColorStop(0,glowColor);core.addColorStop(.25,swirlColor);core.addColorStop(1,"transparent");ctx.globalAlpha=safe(glowStrength+bloom*.12,0,1);ctx.fillStyle=core;ctx.fillRect(0,0,w,h)
      const start=safe(vignetteStart,0,.95),end=Math.max(start+.01,safe(vignetteEnd,.01,1.5)),fade=ctx.createRadialGradient(cx,cy,Math.min(w,h)*start,cx,cy,Math.min(w,h)*end);fade.addColorStop(0,"transparent");fade.addColorStop(1,"#000b");ctx.globalAlpha=.75;ctx.fillStyle=fade;ctx.fillRect(0,0,w,h)
      if(intro && time<1100){ctx.globalAlpha=1-safe(time/1100,0,1);ctx.fillStyle=backgroundColor==='transparent'?'#050509':backgroundColor;ctx.fillRect(0,0,w,h)}
      ctx.restore()
    }
    const tick=(now:number)=>{const dt=last?Math.min(48,now-last):16;elapsed+=dt;last=now;const state=motion.current;if(state.pointer<0){const idle=speed*direction*.0003;state.velocity+=(idle-state.velocity)*Math.max(.001,Math.min(.04,friction*.008));state.angle+=state.velocity*dt}draw(elapsed);frame=visible&&!paused&&!reduced.matches?requestAnimationFrame(tick):0}
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible&&!paused&&!reduced.matches&&!frame)frame=requestAnimationFrame(tick);else if(!visible&&frame){cancelAnimationFrame(frame);frame=0}})
    const resizeObserver=new ResizeObserver(resize);observer.observe(root);resizeObserver.observe(root);resize();if(!paused&&!reduced.matches)frame=requestAnimationFrame(tick)
    const onMotion=()=>{if(reduced.matches&&frame){cancelAnimationFrame(frame);frame=0;draw(elapsed)}else if(!reduced.matches&&visible&&!paused&&!frame)frame=requestAnimationFrame(tick)};reduced.addEventListener("change",onMotion)
    return()=>{observer.disconnect();resizeObserver.disconnect();reduced.removeEventListener("change",onMotion);if(frame)cancelAnimationFrame(frame)}
  },[arms,speed,direction,zoom,layers,layerStep,twist,lineWeight,gamma,armContrast,softness,brightness,bloom,glowStrength,glowRadius,vignetteStart,vignetteEnd,swirlColor,glowColor,backgroundColor,opacity,friction,windup,intro,paused,dpr,replaySeed])
  const down=(event:React.PointerEvent<HTMLDivElement>)=>{onPointerDown?.(event);if(!interactive||event.button!==0)return;motion.current.pointer=event.pointerId;motion.current.downX=event.clientX;motion.current.previousX=event.clientX;motion.current.moved=false;event.currentTarget.setPointerCapture(event.pointerId)}
  const move=(event:React.PointerEvent<HTMLDivElement>)=>{onPointerMove?.(event);const state=motion.current;if(state.pointer!==event.pointerId)return;const dx=event.clientX-state.previousX;state.angle+=dx*spinStrength*.008;state.velocity=dx*spinStrength*.00045;state.moved ||= Math.abs(event.clientX-state.downX)>4;state.previousX=event.clientX}
  const up=(event:React.PointerEvent<HTMLDivElement>)=>{onPointerUp?.(event);const state=motion.current;if(state.pointer!==event.pointerId)return;if(!state.moved)state.velocity+=spinStrength*.001;state.pointer=-1}
  const onKeyDown=(event:React.KeyboardEvent<HTMLDivElement>)=>{props.onKeyDown?.(event);if(event.key==="ArrowLeft"||event.key==="ArrowRight"){event.preventDefault();motion.current.velocity+=(event.key==="ArrowLeft"?-1:1)*spinStrength*.001}}
  return <div {...props} ref={host} role="region" aria-roledescription="animated spiral" aria-label={props["aria-label"]??"Animated spiral light background"} tabIndex={interactive?0:undefined} className={`velocity-momentum-swirl ${className??""}`} style={{width,height,...style}} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onKeyDown={onKeyDown}><canvas ref={canvas} aria-hidden="true"/><div className="velocity-momentum-swirl__content">{children}</div><style>{`.velocity-momentum-swirl{position:relative;display:block;min-height:280px;overflow:hidden;isolation:isolate;touch-action:pan-y;cursor:${interactive?"grab":"default"}}.velocity-momentum-swirl:active{cursor:grabbing}.velocity-momentum-swirl:focus-visible{outline:2px solid #ff805d;outline-offset:-3px}.velocity-momentum-swirl>canvas{position:absolute;inset:0;width:100%;height:100%;display:block}.velocity-momentum-swirl__content{position:relative;z-index:1;display:grid;place-items:center;min-height:inherit;pointer-events:none}.velocity-momentum-swirl__content>*{pointer-events:auto}@media(prefers-reduced-motion:reduce){.velocity-momentum-swirl{cursor:default}}`}</style></div>})
