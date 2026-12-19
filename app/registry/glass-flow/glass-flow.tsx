"use client"

import * as React from "react"

export interface GlassFlowProps extends React.HTMLAttributes<HTMLDivElement> {
  mode?: "media" | "liquid"
  imageSrc?: string
  videoSrc?: string
  backgroundColor?: string
  focusY?: number
  profile?: "fluted" | "reeded" | "prism"
  stripeCount?: number
  angle?: number
  speed?: number
  lensCurvature?: number
  refraction?: number
  chromaticAberration?: number
  saturation?: number
  frostAmount?: number
  grain?: number
  edgeWidth?: number
  edgeBrightness?: number
  edgeSharpness?: number
  theme?: "auto" | "light" | "dark"
  edgeColor?: string
  waveSpeed?: number
  waveAmount?: number
  cursorInteraction?: boolean
  cursorIntensity?: number
  paused?: boolean
  width?: number | string
  height?: number | string
  children?: React.ReactNode
  liquidColors?: readonly [string, string]
  texture?: number
  liquidRadius?: number
  momentum?: number
  swirl?: number
  intensity?: number
  trail?: number
  autoplay?: boolean
  interactive?: boolean
  liquidSpeed?: number
  dpr?: number
}

/** An image or video seen through animated, fluted glass with refractive highlights. */
export function GlassFlow({
  mode = "media",
  imageSrc, videoSrc, focusY = .5, profile = "fluted", stripeCount = 6, angle = -13,
  speed = .05, lensCurvature = .49, refraction = .07, chromaticAberration = .5,
  saturation = 1, frostAmount = 0, grain = .04, edgeWidth = .02, edgeBrightness = .05,
  edgeSharpness = .5, theme = "auto", edgeColor, waveSpeed = 1, waveAmount = 0,
  cursorInteraction = true, cursorIntensity = 1, paused = false,
  liquidColors = ["#5227ff", "#ff9ffc"], texture = .6, liquidRadius = 6.5, momentum = 13,
  swirl = 0, intensity = 1, trail = 1, autoplay = true, interactive = true, liquidSpeed = 1, dpr = 1.5,
  backgroundColor = "#050505",
  width = "100%", height = "100%", className, style, children,
  onPointerMove, onPointerLeave, ...props
}: GlassFlowProps) {
  const root = React.useRef<HTMLDivElement>(null)
  const video = React.useRef<HTMLVideoElement>(null)
  const liquidCanvas = React.useRef<HTMLCanvasElement>(null)
  const liquidControl = React.useRef<{ start: () => void; stop: () => void } | null>(null)
  const liquidOptions = React.useRef({ liquidColors, texture, liquidRadius, momentum, swirl, intensity, trail, autoplay, interactive, liquidSpeed, dpr, paused })
  liquidOptions.current = { liquidColors, texture, liquidRadius, momentum, swirl, intensity, trail, autoplay, interactive, liquidSpeed, dpr, paused }
  const liquidPointer = React.useRef({ x: .5, y: .5, lastX: .5, lastY: .5, lastMove: 0 })
  const safeCount = Math.max(2, Math.min(24, Math.round(stripeCount)))
  React.useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const node = video.current
    const sync = () => {
      if (!node) return
      if (paused || media.matches) node.pause()
      else void node.play().catch(() => {})
    }
    sync(); media.addEventListener("change", sync)
    return () => media.removeEventListener("change", sync)
  }, [paused, videoSrc])

  React.useEffect(() => {
    if (mode !== "liquid") return
    const canvas = liquidCanvas.current, host = root.current, ctx = canvas?.getContext("2d", { alpha: true })
    if (!canvas || !host || !ctx) return
    type Drop = { x:number; y:number; vx:number; vy:number; radius:number; age:number; seed:number; color:number }
    let drops:Drop[] = [], width=1, height=1, frame=0, last=0, tick=0, visible=true, colorIndex=0
    const media=window.matchMedia("(prefers-reduced-motion: reduce)")
    const resize=new ResizeObserver(([entry])=>{width=Math.max(1,entry.contentRect.width);height=Math.max(1,entry.contentRect.height);const ratio=Math.min(3,Math.max(.5,liquidOptions.current.dpr),window.devicePixelRatio||1);canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);ctx.setTransform(ratio,0,0,ratio,0,0);cancelAnimationFrame(frame);draw(performance.now())})
    resize.observe(host)
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)start();else cancelAnimationFrame(frame)})
    observer.observe(host)
    const add=(x:number,y:number,vx:number,vy:number)=>{const o=liquidOptions.current;if(!o.interactive||o.paused)return;drops.push({x,y,vx,vy,radius:Math.max(8,o.liquidRadius*width/90),age:0,seed:Math.random(),color:colorIndex++%2});if(drops.length>110)drops.splice(0,drops.length-110)}
    const draw=(now:number)=>{frame=0;const o=liquidOptions.current;const dt=Math.min(40,now-(last||now));last=now;tick+=dt*.001*o.liquidSpeed
      ctx.globalCompositeOperation="destination-out";ctx.fillStyle=`rgba(0,0,0,${Math.max(.002,Math.min(.12,.018/Math.max(.2,o.trail)))})`;ctx.fillRect(0,0,width,height);ctx.globalCompositeOperation="source-over"
      const pointer=liquidPointer.current
      if(o.autoplay&&!o.paused&&!media.matches&&now-pointer.lastMove>2200&&tick%1<dt*.002){const t=tick*.18;const x=width*(.5+.31*Math.sin(t*1.3)+.08*Math.sin(t*2.7));const y=height*(.5+.3*Math.cos(t*.8));add(x,y,(Math.sin(t)*.8),Math.cos(t*.7)*.5)}
      drops=drops.filter(d=>d.age<Math.max(300,o.trail*3800))
      for(const d of drops){d.age+=dt;const n=d.seed*8+tick*.14;const dx=d.x-width*.5,dy=d.y-height*.5;const force=o.swirl;d.vx+=(Math.cos(n)+(-dy/Math.max(1,height)) * force)*o.texture*.035;d.vy+=(Math.sin(n)+(dx/Math.max(1,width))*force)*o.texture*.035;d.vx*=.992;d.vy*=.992;d.x+=d.vx*o.momentum*o.liquidSpeed;d.y+=d.vy*o.momentum*o.liquidSpeed
        const fade=Math.max(0,1-d.age/Math.max(300,o.trail*3800));const radius=d.radius*(.55+Math.min(1,d.age/180)*.7);const gradient=ctx.createRadialGradient(d.x,d.y,radius*.02,d.x,d.y,radius*2.3);const primary=o.liquidColors[d.color]||"#5227ff",secondary=o.liquidColors[1-d.color]||"#ff9ffc";gradient.addColorStop(0,primary);gradient.addColorStop(.32,primary);gradient.addColorStop(.7,secondary);gradient.addColorStop(1,"rgba(0,0,0,0)");ctx.globalAlpha=Math.max(.01,fade*o.intensity);ctx.fillStyle=gradient;ctx.beginPath();ctx.ellipse(d.x,d.y,radius*(1+o.texture*.15),radius*(.62+o.texture*.2),Math.atan2(d.vy,d.vx),0,Math.PI*2);ctx.fill()
        if(o.swirl>.1){ctx.globalAlpha*=.35;ctx.strokeStyle=secondary;ctx.lineWidth=Math.max(1,radius*.035);ctx.beginPath();ctx.arc(d.x,d.y,radius*(.55+Math.sin(tick+d.seed*10)*.08),n,n+Math.PI*(.7+o.swirl));ctx.stroke()}
      }
      ctx.globalAlpha=1;if(visible&&!o.paused&&!media.matches)frame=requestAnimationFrame(draw)
    }
    function start(){cancelAnimationFrame(frame);frame=requestAnimationFrame(draw)}
    liquidControl.current={start,stop:()=>{cancelAnimationFrame(frame);draw(performance.now())}}
    const motion=()=>{cancelAnimationFrame(frame);if(media.matches)draw(performance.now());else if(!liquidOptions.current.paused)start()}
    media.addEventListener("change",motion);frame=requestAnimationFrame(draw)
    const pointerMove=(event:PointerEvent)=>{const rect=host.getBoundingClientRect();const x=event.clientX-rect.left,y=event.clientY-rect.top;const old=liquidPointer.current;const dx=old.lastMove?x-old.lastX:0,dy=old.lastMove?y-old.lastY:0;liquidPointer.current={x:x/rect.width,y:y/rect.height,lastX:x,lastY:y,lastMove:performance.now()};if(!liquidOptions.current.interactive||event.pointerType==="touch")return;const distance=Math.hypot(dx,dy);if(!old.lastMove)add(x,y,0,0);else{const steps=Math.max(1,Math.ceil(distance/Math.max(8,liquidOptions.current.liquidRadius*width/120)));for(let i=0;i<steps;i++){const t=(i+1)/steps;add(old.lastX+dx*t,old.lastY+dy*t,dx/Math.max(1,distance),dy/Math.max(1,distance))}}if(liquidOptions.current.paused||media.matches){cancelAnimationFrame(frame);draw(performance.now())}}
    host.addEventListener("pointermove",pointerMove)
    return()=>{cancelAnimationFrame(frame);liquidControl.current=null;resize.disconnect();observer.disconnect();media.removeEventListener("change",motion);host.removeEventListener("pointermove",pointerMove)}
  },[mode,dpr])

  React.useEffect(()=>{if(mode!=="liquid")return;if(paused)liquidControl.current?.stop();else liquidControl.current?.start()},[mode,paused])

  const move = (event: React.PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(event)
    if (mode === "liquid") return
    if (!cursorInteraction || event.pointerType === "touch") return
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty("--glass-x", `${((event.clientX - rect.left) / rect.width) * 100}%`)
    event.currentTarget.style.setProperty("--glass-y", `${((event.clientY - rect.top) / rect.height) * 100}%`)
    event.currentTarget.style.setProperty("--glass-light", String(Math.max(0, Math.min(1, cursorIntensity))))
  }
  const leave = (event: React.PointerEvent<HTMLDivElement>) => {
    onPointerLeave?.(event)
    event.currentTarget.style.setProperty("--glass-x", "50%")
    event.currentTarget.style.setProperty("--glass-y", "50%")
    event.currentTarget.style.setProperty("--glass-light", "0")
  }
  const edge = edgeColor ?? (theme === "dark" ? "#fff8ee" : "#f4f7ff")
  const slatWidth = 100 / safeCount
  const background = imageSrc ? `url("${imageSrc.replaceAll('"', '%22')}")` : undefined
  const slats = Array.from({ length: safeCount }, (_, index) => {
    const position = safeCount === 1 ? 50 : (index / (safeCount - 1)) * 100
    const shape = profile === "fluted" ? "inset(0 5% round 50% / 8%)" : profile === "reeded" ? "inset(0 2% round 50% / 18%)" : "polygon(0 0, 94% 0, 100% 8%, 94% 16%, 100% 24%, 94% 32%, 100% 40%, 94% 48%, 100% 56%, 94% 64%, 100% 72%, 94% 80%, 100% 88%, 94% 100%, 0 100%)"
    return <div key={index} aria-hidden="true" className={`velocity-glass-flow__slat velocity-glass-flow__slat--${profile}`} style={{
      left: `${index * slatWidth}%`, width: `${slatWidth + .4}%`, clipPath: shape,
      backgroundImage: background,
      backgroundSize: `${safeCount * 100}% 100%`,
      backgroundPosition: `${position}% ${Math.max(0, Math.min(1, focusY)) * 100}%`,
      filter: `saturate(${Math.max(0, saturation)}) blur(${Math.max(0, frostAmount) * Math.max(0, refraction) * 22}px)`,
      animationDuration: `${Math.max(.2, 1 / Math.max(.005, Math.abs(speed) * Math.max(.05, waveSpeed)))}s`,
      animationDirection: speed < 0 ? "reverse" : "normal",
      animationDelay: `${index * -.17}s`,
      transform: `rotate(${angle}deg) scale(${1 + Math.max(0, lensCurvature) * .018})`,
      "--slat-index": index,
      "--glass-shift": `${Math.max(0, refraction) * 100}%`,
      "--glass-aberration": `${Math.max(0, chromaticAberration) * 3}px`,
      "--glass-wave": `${Math.max(0, waveAmount) * 6}px`,
      "--glass-wave-speed": `${Math.max(.2, 1 / Math.max(.05, waveSpeed))}s`,
      "--glass-edge-width": `${Math.max(0, edgeWidth) * 100}%`,
      "--glass-edge-alpha": Math.max(0, Math.min(1, edgeBrightness)),
      "--glass-edge-blur": `${(1 - Math.max(0, Math.min(1, edgeSharpness))) * 12}px`,
      "--glass-edge-color": edge,
      "--glass-grain": Math.max(0, Math.min(.25, grain)),
    } as React.CSSProperties} />
  })

  return <div ref={root} className={["velocity-glass-flow", paused ? "velocity-glass-flow--paused" : "", className].filter(Boolean).join(" ")} onPointerMove={move} onPointerLeave={leave} style={{
    position: "relative", display: "block", overflow: "hidden", isolation: "isolate", width, height,
    minHeight: 240, backgroundColor: mode === "liquid" ? backgroundColor : "#11151e", "--glass-x": "50%", "--glass-y": "50%", "--glass-light": "0", ...style,
  } as React.CSSProperties} {...props}>
    {mode === "liquid" ? <><div className="velocity-glass-flow__liquid-base" aria-hidden="true" style={{ background: backgroundColor }} /><canvas ref={liquidCanvas} className="velocity-glass-flow__liquid-canvas" aria-hidden="true" /></> : videoSrc ? <video ref={video} className="velocity-glass-flow__media" src={videoSrc} poster={imageSrc} muted loop playsInline autoPlay={!paused} onError={event => { event.currentTarget.style.display = "none" }} style={{ objectPosition: `50% ${Math.max(0, Math.min(1, focusY)) * 100}%` }} /> : imageSrc ? <img className="velocity-glass-flow__media" src={imageSrc} alt="" draggable={false} style={{ objectPosition: `50% ${Math.max(0, Math.min(1, focusY)) * 100}%` }} /> : <div className="velocity-glass-flow__fallback" aria-hidden="true" />}
    <div className={`velocity-glass-flow__slats velocity-glass-flow__slats--${profile}`} aria-hidden="true">{slats}</div>
    {grain > 0 && <div className="velocity-glass-flow__grain" aria-hidden="true" style={{ opacity: Math.min(.2, grain) }} />}
    <div className="velocity-glass-flow__cursor" aria-hidden="true" />
    <div className="velocity-glass-flow__content">{children}</div>
    <style>{`
      .velocity-glass-flow{--glass-x:50%;--glass-y:50%;--glass-light:0;touch-action:pan-y}
      .velocity-glass-flow__media,.velocity-glass-flow__fallback{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:saturate(var(--glass-saturation,1));}
      .velocity-glass-flow__liquid-base,.velocity-glass-flow__liquid-canvas{position:absolute;inset:0;width:100%;height:100%}.velocity-glass-flow__liquid-base{background:var(--liquid-background,#050505)}.velocity-glass-flow__liquid-canvas{pointer-events:none}
      .velocity-glass-flow__fallback{background:radial-gradient(ellipse at 68% 28%,#f5a8d7 0,transparent 28%),radial-gradient(ellipse at 35% 70%,#67d8e7 0,transparent 34%),linear-gradient(135deg,#222643,#11131c 50%,#3e2b48)}
      .velocity-glass-flow__slats{position:absolute;inset:-3%;overflow:hidden;pointer-events:none;mix-blend-mode:screen}
      .velocity-glass-flow__slat{position:absolute;top:0;height:100%;background-repeat:no-repeat;opacity:.36;animation:velocity-glass-drift var(--glass-wave-speed,8s) ease-in-out infinite alternate;will-change:transform,background-position;box-shadow:inset 1px 0 var(--glass-edge-width) rgba(255,255,255,var(--glass-edge-alpha));}
      .velocity-glass-flow__slat--fluted{background-color:rgba(211,239,255,.08);border-left:1px solid rgba(255,255,255,.12);border-right:1px solid rgba(255,255,255,.18);box-shadow:inset 2px 0 12px rgba(255,255,255,.17),inset -3px 0 16px rgba(4,8,24,.34),0 0 1px var(--glass-edge-color)}
      .velocity-glass-flow__slat--reeded{background-color:rgba(218,235,255,.1);border-left:1px solid rgba(255,255,255,.12);border-right:1px solid rgba(255,255,255,.2);box-shadow:inset 4px 0 18px rgba(255,255,255,.2),inset -4px 0 18px rgba(4,8,24,.35)}
      .velocity-glass-flow__slat--prism{background-color:rgba(207,231,255,.1);box-shadow:inset 3px 0 10px rgba(255,255,255,.24),inset -4px 0 12px rgba(12,8,35,.38)}
      .velocity-glass-flow__slat::before{content:"";position:absolute;inset:0;box-shadow:inset calc(var(--glass-aberration)*-1) 0 0 rgba(255,74,198,.24),inset var(--glass-aberration) 0 0 rgba(69,223,255,.25);mix-blend-mode:screen;}
      .velocity-glass-flow__slat::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,transparent,rgba(255,255,255,.28) var(--glass-edge-width),transparent 45%,rgba(255,255,255,.2) 70%,transparent);filter:blur(var(--glass-edge-blur));mix-blend-mode:screen;}
      .velocity-glass-flow--paused .velocity-glass-flow__slat{animation-play-state:paused!important}
      .velocity-glass-flow__grain{position:absolute;inset:0;pointer-events:none;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.86' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.35'/%3E%3C/svg%3E");mix-blend-mode:soft-light}
      .velocity-glass-flow__cursor{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse 22% 42% at var(--glass-x) var(--glass-y),rgba(255,255,255,calc(var(--glass-light)*.3)),transparent 72%);mix-blend-mode:screen;transition:opacity .2s}
      .velocity-glass-flow__content{position:relative;z-index:1;display:grid;place-items:center;min-height:inherit;pointer-events:none}.velocity-glass-flow__content>*{pointer-events:auto}
      @keyframes velocity-glass-drift{from{background-position:calc(var(--glass-shift)*-1) 0;translate:calc(var(--glass-wave)*-1) 0;filter:brightness(.9) hue-rotate(-3deg)}to{background-position:var(--glass-shift) 0;translate:var(--glass-wave) 0;filter:brightness(1.2) hue-rotate(3deg)}}
      @media(prefers-reduced-motion:reduce){.velocity-glass-flow__slat{animation:none!important;will-change:auto}.velocity-glass-flow__cursor{display:none}}
    `}</style>
  </div>
}
