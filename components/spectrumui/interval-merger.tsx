"use client"
import * as React from "react"
export function mergeIntervals(input: [number,number][]) {
 const sorted=input.map(([a,b])=>[Math.min(a,b),Math.max(a,b)] as [number,number]).sort((a,b)=>a[0]-b[0])
 const out: [number,number][]=[]
 for(const [a,b] of sorted){const last=out[out.length-1];if(last&&a<=last[1])last[1]=Math.max(last[1],b);else out.push([a,b])}
 return out
}
export interface IntervalMergerProps { initialValue?:string; className?:string }
export function IntervalMerger({initialValue="1:4, 3:6, 9:12",className=""}:IntervalMergerProps){
 const [value,setValue]=React.useState(initialValue)
 const parts=value.split(",").map(v=>/^\s*(-?\d+(?:\.\d+)?)\s*:\s*(-?\d+(?:\.\d+)?)\s*$/.exec(v.replace(/^(\s*\d+(?:\.\d+)?)\s*-\s*/, "$1:")))
 const valid=parts.every(Boolean), merged=valid?mergeIntervals(parts.map(m=>[Number(m![1]),Number(m![2])])):[]
 const min=valid?Math.min(...merged.map(r=>r[0])):0, max=valid?Math.max(...merged.map(r=>r[1])):1
 const span=Math.max(1,max-min)
 return <section className={`w-full max-w-md rounded-xl border border-zinc-300 p-4 dark:border-zinc-800 ${className}`}><h3 className="font-semibold">Interval merger</h3><label className="mt-3 block text-sm">Ranges (start:end)<input className="mt-1 w-full rounded border border-zinc-400 bg-transparent p-2" value={value} onChange={e=>setValue(e.target.value)} aria-invalid={!valid}/></label>{valid && <div className="mt-4 space-y-2" aria-label="Merged interval visualization">{merged.map(([a,b],i)=><div key={i} className="relative h-5 rounded bg-zinc-200 dark:bg-zinc-800"><div className="absolute h-full rounded bg-orange-500" style={{left: (a-min)/span*100+"%", width: Math.max(1,(b-a)/span*100)+"%"}}/></div>)}</div>}<p className="mt-3 text-sm" aria-live="polite">{valid?merged.map(([a,b])=>`[${a}, ${b}]`).join(" · "):"Enter comma separated ranges such as 1:4, 3:6."}</p></section>
}
