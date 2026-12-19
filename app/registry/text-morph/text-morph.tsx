"use client"

import * as React from "react"

export interface TextMorphProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children" | "onChange"> {
  words?: string[]
  morph?: "liquid" | "blur"
  morphColor?: string
  tint?: number
  align?: "left" | "center" | "right"
  interval?: number
  duration?: number
  stagger?: number
  staggerFrom?: "start" | "end" | "center" | "edges" | "random"
  trigger?: "auto" | "hover" | "click"
  loop?: boolean
  intro?: boolean
  startOnView?: boolean
  pauseOnHover?: boolean
  paused?: boolean
  fontSize?: number | string
  fontWeight?: number | string
  letterSpacing?: number
  textRef?: React.Ref<{ next: () => void; goTo: (index: number) => void }>
  onChange?: (word: string, index: number) => void
}

/** Morph between short phrases with a staggered, shared-space character transition. */
export function TextMorph({
  words = ["Imagine", "Create", "Launch"], morph = "blur", morphColor = "#f97316",
  tint = .35, align = "center", interval = 2600, duration = 700, stagger = .24,
  staggerFrom = "start", trigger = "auto", loop = true, intro = true,
  startOnView = true, pauseOnHover = false, paused = false, fontSize, fontWeight,
  letterSpacing = -.04, textRef, onChange, className, style, ...props
}: TextMorphProps) {
  const list = words.length ? words : [""]
  const [index, setIndex] = React.useState(0)
  const [transition, setTransition] = React.useState<{ from: string; to: string; id: number } | null>(null)
  const [inView, setInView] = React.useState(!startOnView)
  const [hovered, setHovered] = React.useState(false)
  const sequence = React.useRef(0)
  const root = React.useRef<HTMLSpanElement>(null)
  const timeout = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  const reduced = React.useRef(false)
  const current = list[Math.min(index, list.length - 1)]
  const goTo = React.useCallback((next: number) => {
    const normalized = loop ? (next % list.length + list.length) % list.length : Math.max(0, Math.min(list.length - 1, next))
    if (normalized === index || list.length < 2) return
    if (timeout.current) clearTimeout(timeout.current)
    sequence.current += 1
    const target = list[normalized]
    if (reduced.current) { setIndex(normalized); setTransition(null); onChange?.(target, normalized); return }
    setTransition({ from: current, to: target, id: sequence.current })
    setIndex(normalized)
    timeout.current = setTimeout(() => { setTransition(null); onChange?.(target, normalized) }, Math.max(0, duration) + Math.max(0, stagger) * Math.max(0, Math.max(current.length, target.length)-1) * duration)
  }, [current, duration, index, list, loop, onChange, stagger])
  const next = React.useCallback(() => goTo(index + 1), [goTo, index])
  React.useImperativeHandle(textRef, () => ({ next, goTo }), [next, goTo])
  React.useEffect(() => { reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches }, [])
  React.useEffect(() => {
    if (!startOnView || !root.current) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: .1 })
    observer.observe(root.current)
    return () => observer.disconnect()
  }, [startOnView])
  React.useEffect(() => {
    if (trigger !== "auto" || paused || !inView || (pauseOnHover && hovered) || list.length < 2) return
    const id = window.setInterval(next, Math.max(400, interval))
    return () => window.clearInterval(id)
  }, [trigger, paused, inView, pauseOnHover, hovered, interval, next, list.length])
  React.useEffect(() => () => { if (timeout.current) clearTimeout(timeout.current) }, [])
  React.useEffect(() => { setIndex(0); setTransition(null) }, [words])
  const orders = (text: string) => {
    const ids = Array.from(text, (_,i)=>i)
    if(staggerFrom==="end")ids.reverse()
    if(staggerFrom==="center")ids.sort((a,b)=>Math.abs(a-(text.length-1)/2)-Math.abs(b-(text.length-1)/2))
    if(staggerFrom==="edges")ids.sort((a,b)=>Math.min(a,text.length-1-a)-Math.min(b,text.length-1-b))
    if(staggerFrom==="random")ids.sort(()=>Math.random()-.5)
    return new Map(ids.map((id,pos)=>[id,pos]))
  }
  const Tag = "span"
  const visual = transition ? transition.to : current
  const order = orders(visual)
  const activate = () => { if (trigger === "click") next() }
  return <Tag ref={root} {...props} aria-label={current} role={trigger==="click"?"button":props.role} tabIndex={trigger==="click"?(props.tabIndex??0):props.tabIndex} onKeyDown={event=>{props.onKeyDown?.(event);if(!event.defaultPrevented&&trigger==="click"&&(event.key==="Enter"||event.key===" ")){event.preventDefault();next()}}} onClick={event=>{props.onClick?.(event);if(!event.defaultPrevented)activate()}} onPointerEnter={event=>{props.onPointerEnter?.(event);setHovered(true);if(trigger==="hover")next()}} onPointerLeave={event=>{props.onPointerLeave?.(event);setHovered(false)}} className={["text-morph",className].filter(Boolean).join(" ")} style={{display:"inline-grid",position:"relative",verticalAlign:"baseline",textAlign:align,fontSize,fontWeight,letterSpacing:`${letterSpacing}em`,"--morph-time":`${Math.max(0,duration)}ms`,"--morph-tint":Math.max(0,Math.min(1,tint)),"--morph-color":morphColor,...style} as React.CSSProperties}>
    <span className="text-morph__measure" aria-hidden="true">{list.reduce((longest,word)=>word.length>longest.length?word:longest,"")}</span>
    <span className="text-morph__current" aria-hidden="true">{Array.from(visual).map((char,i)=><span key={`${transition?.id??0}-${i}`} className="text-morph__char" style={{animationDelay:`${(order.get(i)??i)*stagger*duration}ms`}}>{char}</span>)}</span>
    {transition&&<span className="text-morph__previous" aria-hidden="true">{Array.from(transition.from).map((char,i)=><span key={`${transition.id}-old-${i}`} className="text-morph__old" style={{animationDelay:`${i*stagger*duration}ms`}}>{char}</span>)}</span>}
    <style>{`.text-morph__measure,.text-morph__current,.text-morph__previous{grid-area:1/1;white-space:pre}.text-morph__measure{visibility:hidden;pointer-events:none}.text-morph__char,.text-morph__old{display:inline-block}.text-morph__current .text-morph__char{animation:${intro?"text-morph-in":"text-morph-stay"} var(--morph-time) cubic-bezier(.2,.7,.2,1) both}.text-morph__previous{pointer-events:none}.text-morph__old{animation:text-morph-out var(--morph-time) cubic-bezier(.2,.7,.2,1) both}@keyframes text-morph-in{0%{opacity:0;filter:${morph==="blur"?"blur(10px)":"blur(2px)"};transform:translateY(.35em) scale(.96);color:color-mix(in srgb,currentColor calc((1 - var(--morph-tint))*100%),var(--morph-color))}100%{opacity:1;filter:blur(0);transform:translateY(0) scale(1);color:currentColor}}@keyframes text-morph-stay{to{opacity:1}}@keyframes text-morph-out{to{opacity:0;filter:blur(8px);transform:translateY(-.2em) scale(1.03)}}.text-morph:focus-visible{outline:2px solid var(--morph-color);outline-offset:4px}@media(prefers-reduced-motion:reduce){.text-morph__char,.text-morph__old{animation:none!important;filter:none!important;transform:none!important}}`}</style>
  </Tag>
}
