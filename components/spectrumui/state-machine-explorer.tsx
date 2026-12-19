"use client"
import * as React from "react"
export interface StateMachineExplorerProps {
  initialState?: string
  transitions?: Record<string, Record<string, string>>
  className?: string
}
const example = { idle: { start: "running" }, running: { pause: "paused", finish: "done" }, paused: { resume: "running", reset: "idle" }, done: { reset: "idle" } }
export function StateMachineExplorer({initialState="idle",transitions=example,className=""}:StateMachineExplorerProps){
 const [state,setState]=React.useState(initialState)
 const [history,setHistory]=React.useState<string[]>([initialState])
 const actions=transitions[state]??{}
 const reset=()=>{setState(initialState);setHistory([initialState])}
 const advance=(event:string)=>{const next=actions[event];if(next===undefined)return;setState(next);setHistory(h=>[...h.slice(-19),next])}
 return <section className={`w-full max-w-lg rounded-xl border border-zinc-300 p-4 dark:border-zinc-800 ${className}`}>
 <h3 className="font-semibold">State machine explorer</h3>
 <div className="my-4 flex flex-wrap gap-2">{Object.keys(transitions).map(s=><span key={s} className={`rounded-lg border px-3 py-2 font-mono text-sm ${s===state?"border-orange-500 bg-orange-500/15":"border-zinc-400"}`}>{s}</span>)}</div>
 <p className="text-sm" aria-live="polite">Current state: {state}</p>
 <div className="my-3 flex flex-wrap gap-2">{Object.keys(actions).map(event=><button key={event} type="button" className="rounded-lg border border-zinc-400 px-3 py-1 text-sm" onClick={()=>advance(event)}>{event} →</button>)}<button type="button" className="rounded-lg border border-zinc-400 px-3 py-1 text-sm" onClick={reset}>Reset</button></div>
 <p className="break-words font-mono text-xs text-zinc-500">{history.join(" → ")}</p>
 </section>
}
