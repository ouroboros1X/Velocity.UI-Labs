"use client"

import * as React from "react"

export interface SmokeTypeProps extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  text?: string
  smokeColor?: string
  direction?: "left" | "right" | "center" | "edges" | "random"
  trigger?: "view" | "mount" | "manual"
  visible?: boolean
  replayOnHover?: boolean
  delay?: number
  duration?: number
  stagger?: number
  rise?: number
  turbulence?: number
  softness?: number
  density?: number
  speed?: number
  fontSize?: number | string
  fontWeight?: number | string
  letterSpacing?: string
  lineHeight?: number
  align?: "left" | "center" | "right"
  as?: "span" | "div" | "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6"
  smokeRef?: React.Ref<{ replay: () => void; condense: () => void; dissolve: () => void }>
  onComplete?: () => void
}

/** Text condenses out of soft drifting smoke, letter by letter. */
export function SmokeType({
  text = "Out of thin air", smokeColor = "#f97316", direction = "left", trigger = "view",
  visible = true, replayOnHover = false, delay = .12, duration = .75, stagger = .055,
  rise = 1, turbulence = .7, softness = 1, density = .8, speed = 1,
  fontSize = "clamp(2.5rem, 8vw, 6rem)", fontWeight = 600, letterSpacing = "-0.035em",
  lineHeight = 1.1, align = "center", as = "span", smokeRef, onComplete,
  className, style, ...props
}: SmokeTypeProps) {
  const letters = Array.from(text)
  const [run, setRun] = React.useState(0)
  const [shown, setShown] = React.useState(visible)
  const [hovered, setHovered] = React.useState(-1)
  const root = React.useRef<HTMLElement>(null)
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  const started = React.useRef(false)
  const orderForReveal = React.useCallback(() => {
    const indexes = letters.map((_,i)=>i).filter(i=>! /\s/.test(letters[i]))
    if(direction==="right")indexes.reverse()
    if(direction==="center")indexes.sort((a,b)=>Math.abs(a-(letters.length-1)/2)-Math.abs(b-(letters.length-1)/2))
    if(direction==="edges")indexes.sort((a,b)=>Math.min(a,letters.length-a)-Math.min(b,letters.length-b))
    if(direction==="random")indexes.sort(()=>Math.random()-.5)
    return indexes
  },[letters.join(""),direction])
  const replay = React.useCallback(() => {
    if(timer.current)clearTimeout(timer.current)
    if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){setShown(true);started.current=true;onComplete?.();return}
    setShown(false)
    requestAnimationFrame(()=>{setRun(x=>x+1);setShown(true)})
    started.current=true
    const count=orderForReveal().length
    timer.current=setTimeout(()=>onComplete?.(),Math.max(0,delay*1000)+(count-1)*Math.max(0,stagger*1000)/Math.max(.1,speed)+duration*1000)
  },[delay,stagger,speed,duration,orderForReveal,onComplete])
  const condense=React.useCallback(()=>{setShown(true);replay()},[replay])
  const dissolve=React.useCallback(()=>{if(timer.current)clearTimeout(timer.current);setShown(false)},[])
  React.useImperativeHandle(smokeRef,()=>({replay,condense,dissolve}),[replay,condense,dissolve])
  React.useEffect(()=>{setShown(visible);started.current=false},[text,visible])
  React.useEffect(()=>{if(trigger==="mount")replay()},[trigger,replay])
  React.useEffect(()=>{if(trigger!=="view"||!root.current)return;const obs=new IntersectionObserver(([entry])=>{if(entry.isIntersecting&&!started.current)replay()},{threshold:.4});obs.observe(root.current);return()=>obs.disconnect()},[trigger,replay])
  React.useEffect(()=>()=>{if(timer.current)clearTimeout(timer.current)},[])
  const indices=orderForReveal();const delays=new Map(indices.map((i,pos)=>[i,Math.max(0,delay)+pos*Math.max(0,stagger)/Math.max(.1,speed)]))
  const Tag=as
  const enter=(event:React.PointerEvent<HTMLElement>)=>{props.onPointerEnter?.(event);if(replayOnHover&&event.pointerType!=="touch")replay()}
  const move=(event:React.PointerEvent<HTMLElement>)=>{props.onPointerMove?.(event);if(event.pointerType==="touch")return;const target=event.target;if(target instanceof HTMLElement&&target.dataset.smokeIndex){const i=Number(target.dataset.smokeIndex);setHovered(current=>current===i?current:i)}}
  return <Tag ref={root as React.Ref<never>} {...props} aria-label={text} aria-busy={!shown} className={["smoke-type",shown?"smoke-type--visible":"smoke-type--hidden",className].filter(Boolean).join(" ")} onPointerEnter={enter} onPointerMove={move} onPointerLeave={event=>{props.onPointerLeave?.(event);setHovered(-1)}} style={{display:"inline-block",maxWidth:"100%",fontSize,fontWeight,letterSpacing,lineHeight,textAlign:align,...style}}>
    <span aria-hidden="true">{letters.map((char,i)=>{const wait=`${delays.get(i)??0}s`;return <span key={`${run}-${i}`} data-smoke-index={i} data-smoke-char={char} className={hovered===i?"smoke-type__letter smoke-type__letter--brush":"smoke-type__letter"} style={{whiteSpace:/\s/.test(char)?"pre":"normal",animationDelay:wait,"--smoke-color":smokeColor,"--smoke-rise":`${Math.max(0,rise)}em`,"--smoke-turbulence":`${Math.max(0,turbulence)*18}px`,"--smoke-blur":`${Math.max(0,softness)*10}px`,"--smoke-density":Math.max(0,Math.min(1,density)),"--smoke-duration":`${Math.max(.1,duration/Math.max(.1,speed))}s`} as React.CSSProperties}>{char}</span>})}</span>
    <style>{`.smoke-type__letter{position:relative;display:inline-block;transition:opacity 250ms ease,filter 400ms ease,transform 500ms cubic-bezier(.2,.7,.2,1);animation-duration:var(--smoke-duration);animation-fill-mode:both}.smoke-type--hidden .smoke-type__letter{opacity:0;filter:blur(var(--smoke-blur));transform:translate3d(0,calc(var(--smoke-rise)*-1),0)}.smoke-type--visible .smoke-type__letter{animation-name:smoke-condense}.smoke-type__letter::before{content:attr(data-smoke-char);position:absolute;inset:0;color:var(--smoke-color);opacity:0;filter:blur(var(--smoke-blur));text-shadow:0 0 1em var(--smoke-color);pointer-events:none}.smoke-type__letter--brush::before{opacity:calc(var(--smoke-density)*.65);animation:smoke-drift 600ms ease-out both}.smoke-type--visible .smoke-type__letter{animation-name:smoke-condense}@keyframes smoke-condense{0%{opacity:0;filter:blur(var(--smoke-blur));transform:translate3d(var(--smoke-turbulence),calc(var(--smoke-rise)*-1),0)}55%{opacity:.55;filter:blur(calc(var(--smoke-blur)*.55));transform:translate3d(calc(var(--smoke-turbulence)*-.3),-.2em,0)}100%{opacity:1;filter:blur(0);transform:translate3d(0,0,0)}}@keyframes smoke-drift{0%{opacity:0;transform:translateY(0) scale(.75)}35%{opacity:.7}100%{opacity:0;transform:translateY(-1.1em) scale(1.7)}}@media(prefers-reduced-motion:reduce){.smoke-type__letter,.smoke-type__letter--brush::before{animation:none!important;transition:none!important;filter:none!important;opacity:1!important;transform:none!important}}`}</style>
  </Tag>
}
