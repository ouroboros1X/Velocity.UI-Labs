"use client"
import {useState} from "react"

export default function Demo(_props: {variant?:string} = {}) {
  const [queue,setQueue] = useState([0, 1, 2])
  const [answer,setAnswer] = useState(false)
  const cards=[["What is a closure?","A function with access to its enclosing lexical scope."],["What is HTTP 204?","A successful response without content."],["What is rem?","A unit relative to the root font size."]]
  return <section className="w-full max-w-3xl mx-auto rounded-2xl border border-zinc-500/25 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 text-sm p-5 sm:p-7 space-y-5 shadow-sm [overflow-wrap:anywhere] [&_label]:block [&_label]:font-medium [&_input:not([type=checkbox])]:w-full [&_textarea]:w-full [&_select]:w-full [&_input]:accent-amber-500 [&_input]:rounded-lg [&_select]:rounded-lg [&_textarea]:rounded-lg [&_input]:border [&_select]:border [&_textarea]:border [&_input]:border-zinc-500/30 [&_textarea]:border-zinc-500/30 [&_select]:border-zinc-500/30 [&_input]:p-2 [&_select]:p-2 [&_textarea]:p-3 [&_textarea]:font-mono [&_input]:mt-2 [&_select]:mt-2 [&_textarea]:mt-2 [&_option]:text-black [&_option]:bg-white [&_button]:rounded-lg [&_button]:py-2 [&_button]:px-3 [&_button]:bg-zinc-100 dark:[&_button]:bg-zinc-800 [&_button:hover]:underline [&_button[aria-pressed=true]]:bg-amber-600 [&_button[aria-pressed=true]]:text-white [&_small]:text-zinc-500 dark:[&_small]:text-zinc-400 [&_pre]:whitespace-pre-wrap [&_pre]:text-xs [&_pre]:leading-6">
    <header className="flex items-center gap-3"><span className="h-5 w-1 rounded-full bg-amber-500"/><h2 className="text-xl font-semibold tracking-tight">Recall Card Session</h2></header>
    <div className="flex flex-wrap gap-3 items-center justify-between"><small>Web fundamentals</small>{queue.length} left</div>{queue.length?<><button className="w-full min-h-48 text-2xl" onClick={()=>setAnswer(!answer)}>{cards[queue[0]][answer?1:0]}</button><div className="flex flex-wrap gap-3 items-center justify-between"><button onClick={()=>{setQueue([...queue.slice(1),queue[0]]);setAnswer(false)}}>Review later</button><button onClick={()=>{setQueue(queue.slice(1));setAnswer(false)}}>Got it</button></div></>:<button onClick={()=>setQueue([0,1,2])}>Study again</button>}
  </section>
}
