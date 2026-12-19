"use client"
import * as React from "react"
export interface HeapExplorerProps { initialValues?: number[]; className?: string }
export function HeapExplorer({initialValues=[4,9,2,7,5],className=""}:HeapExplorerProps){
 const [heap,setHeap]=React.useState<number[]>(()=>{const a:number[]=[];for(const n of initialValues)if(Number.isFinite(n))insert(a,n);return a})
 const [value,setValue]=React.useState("")
 function insert(a:number[],n:number){a.push(n);let i=a.length-1;while(i>0){const p=Math.floor((i-1)/2);if(a[p]<=a[i])break;[a[p],a[i]]=[a[i],a[p]];i=p}}
 function remove(){setHeap(prev=>{const a=[...prev],last=a.pop();if(!a.length||last===undefined)return a;a[0]=last;let i=0;while(true){let m=i;for(const j of [2*i+1,2*i+2])if(j<a.length&&a[j]<a[m])m=j;if(m===i)break;[a[i],a[m]]=[a[m],a[i]];i=m}return a})}
 return <section className={`w-full max-w-lg rounded-xl border border-zinc-300 p-4 dark:border-zinc-800 ${className}`}><h3 className="font-semibold">Min heap explorer</h3>
 <form className="my-3 flex gap-2" onSubmit={e=>{e.preventDefault();const n=Number(value);if(!value.trim()||!Number.isFinite(n))return;setHeap(prev=>{const a=[...prev];insert(a,n);return a});setValue("")}}>
 <input aria-label="Number to insert" type="number" value={value} onChange={e=>setValue(e.target.value)} className="min-w-0 rounded border border-zinc-400 bg-transparent p-2"/><button className="rounded border px-3">Insert</button><button type="button" disabled={!heap.length} onClick={remove} className="rounded border px-3 disabled:opacity-40">Pop min</button></form>
 <div aria-live="polite" className="space-y-2">{Array.from({length:heap.length?Math.floor(Math.log2(heap.length))+1:0},(_,level)=><div key={level} className="flex justify-around gap-1">{heap.slice(2**level-1,2**(level+1)-1).map((n,i)=><span key={i} className="rounded-full border border-orange-500 px-3 py-1 font-mono">{n}</span>)}</div>)}</div>
 <p className="mt-3 text-sm text-zinc-500">{heap.length? `Minimum: ${heap[0]} · ${heap.length} items`:"Heap is empty"}</p></section>
}
