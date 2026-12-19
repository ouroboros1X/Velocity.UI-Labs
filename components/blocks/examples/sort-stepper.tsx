"use client"
import {useState} from "react"

export default function Demo(_props: {variant?:string} = {}) {
  const [step,setStep] = useState(0)
  const v=[5,2,6,1,4,3]
  const frames=[{v:[...v],message:"Initial order"}]
  for(let n=v.length-1;n>0;n--)for(let i=0;i<n;i++){const swap=v[i]>v[i+1];if(swap)[v[i],v[i+1]]=[v[i+1],v[i]];frames.push({v:[...v],message:(swap?"Swap ":"Keep ")+(i+1)+" and "+(i+2)})}
  return <section className="w-full max-w-3xl mx-auto rounded-2xl border border-zinc-500/25 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 text-sm p-5 sm:p-7 space-y-5 shadow-sm [overflow-wrap:anywhere] [&_label]:block [&_label]:font-medium [&_input:not([type=checkbox])]:w-full [&_textarea]:w-full [&_select]:w-full [&_input]:accent-amber-500 [&_input]:rounded-lg [&_select]:rounded-lg [&_textarea]:rounded-lg [&_input]:border [&_select]:border [&_textarea]:border [&_input]:border-zinc-500/30 [&_textarea]:border-zinc-500/30 [&_select]:border-zinc-500/30 [&_input]:p-2 [&_select]:p-2 [&_textarea]:p-3 [&_textarea]:font-mono [&_input]:mt-2 [&_select]:mt-2 [&_textarea]:mt-2 [&_option]:text-black [&_option]:bg-white [&_button]:rounded-lg [&_button]:py-2 [&_button]:px-3 [&_button]:bg-zinc-100 dark:[&_button]:bg-zinc-800 [&_button:hover]:underline [&_button[aria-pressed=true]]:bg-amber-600 [&_button[aria-pressed=true]]:text-white [&_small]:text-zinc-500 dark:[&_small]:text-zinc-400 [&_pre]:whitespace-pre-wrap [&_pre]:text-xs [&_pre]:leading-6">
    <header className="flex items-center gap-3"><span className="h-5 w-1 rounded-full bg-amber-500"/><h2 className="text-xl font-semibold tracking-tight">Sorting Algorithm Stepper</h2></header>
    <div className="flex items-end justify-center h-52 gap-2">{frames[step].v.map(n=><div className="text-center flex-1 bg-amber-400 text-black rounded-t-lg" style={{height:n*30}} key={n}>{n}</div>)}</div><div className="flex flex-wrap gap-3 items-center justify-between"><button disabled={!step} onClick={()=>setStep(step-1)}>Back</button><b>{frames[step].message}</b><button onClick={()=>setStep((step+1)%frames.length)}>{step===frames.length-1?"Reset":"Step →"}</button></div>
  </section>
}
