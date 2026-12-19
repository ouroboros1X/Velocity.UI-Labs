"use client"
import * as React from "react"
export interface RollingCounterProps extends React.HTMLAttributes<HTMLSpanElement>{
 value:number
 locale?:string
 currency?:string
 format?:"decimal"|"currency"|"percent"
 duration?:number
}
type Part={type:string;value:string}
export function RollingCounter({value,locale="en-US",currency="USD",format="decimal",duration=650,className="",...props}:RollingCounterProps){
 const parts=React.useMemo(()=>new Intl.NumberFormat(locale,{style:format,currency:format==="currency"?currency:undefined,maximumFractionDigits:2}).formatToParts(value),[value,locale,currency,format])
 return <span {...props} aria-label={new Intl.NumberFormat(locale,{style:format,currency:format==="currency"?currency:undefined,maximumFractionDigits:2}).format(value)} className={`inline-flex tabular-nums ${className}`}>
 {parts.map((p,i)=>/^\d$/.test(p.value)?<span key={i} aria-hidden className="relative inline-block h-[1.2em] min-w-[.62em] overflow-hidden align-middle"><span className="flex flex-col transition-transform ease-out" style={{transform:`translateY(-${Number(p.value)*10}%)`,transitionDuration:`${Math.max(0,duration)}ms`}}>{Array.from({length:10},(_,n)=><span key={n} className="h-[1.2em] leading-[1.2em] text-center">{n}</span>)}</span></span>:<span key={i}>{p.value}</span>)}
 <style>{`@media(prefers-reduced-motion:reduce){.rolling-counter span{transition:none!important}}`}</style>
 </span>
}
