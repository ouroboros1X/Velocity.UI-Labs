"use client"
import {useEffect,useRef,useState,type ReactNode} from "react"
import {Button} from "../src/button.js"
type Text={text:string}
type Sequence={words:string[];interval?:number}
function useFrame(count:number,interval:number,loop:boolean){
 const [frame,set]=useState(0)
 useEffect(()=>{
 const mq=matchMedia("(prefers-reduced-motion: reduce)")
 let timer:ReturnType<typeof setInterval>
 function start(){
 clearInterval(timer);set(mq.matches&&!loop?count:0)
 if(mq.matches||!count)return
 let i=0
 timer=setInterval(()=>{i++;set(loop?i%count:i);if(!loop&&i>=count)clearInterval(timer)},Math.max(25,interval))
 }
 start();mq.addEventListener("change",start);return()=>{clearInterval(timer);mq.removeEventListener("change",start)}
 },[count,interval,loop])
 return frame
}
function WordCycle({words,interval=2200,mode}:Sequence&{mode:"slide"|"box"|"layout"|"board"}){
 const index=useFrame(words.length,interval,true)
 const word=words[index]??words[0]??""
 return <span className={"inline-grid align-middle "+(mode==="box"?"overflow-hidden rounded-lg border bg-muted px-3 py-1":"")} style={mode==="layout"?{minWidth:Math.max(0,...words.map(w=>w.length))+"ch"}:undefined}>
 <span key={word} className={mode==="board"?"flex gap-0.5":mode==="box"?"motion-safe:animate-[vui-slide_360ms_ease-out]":"motion-safe:animate-[vui-turn_380ms_ease-out]"}>{mode==="board"?Array.from(word).map((char,i)=><span key={i} style={{animationDelay:i*35+"ms"}} className="rounded-sm bg-primary px-1 font-mono text-primary-foreground motion-safe:animate-[vui-turn_350ms_ease-out_both]">{char}</span>):word}</span></span>
}
export function FlipWords(props:Sequence){return <WordCycle {...props} mode="slide"/>}
export function BoxedWordFlip(props:Sequence){return <WordCycle {...props} mode="box"/>}
export function StableWordFlip(props:Sequence){return <WordCycle {...props} mode="layout"/>}
export function SplitFlapText(props:Sequence){return <WordCycle {...props} mode="board"/>}
export function TypewriterText({text,delay=65}:Text&{delay?:number}){
 const letters=Array.from(text),index=useFrame(letters.length,delay,false)
 return <span aria-label={text} className="font-mono"><span aria-hidden="true">{letters.slice(0,index).join("")}<span className="motion-safe:animate-pulse">▎</span></span></span>
}
export function TerminalPlayback({lines,delay=600}:{lines:string[];delay?:number}){
 const step=useFrame(lines.length,delay,false)
 return <pre aria-label="Terminal transcript" className="min-h-24 overflow-auto rounded-xl bg-slate-950 p-4 text-emerald-300"><code>{lines.slice(0,step).join("\n")}</code></pre>
}
export function DecodingText({text}:Text){
 const chars=Array.from(text),step=useFrame(chars.length,60,false)
 return <span aria-label={text} className="font-mono"><span aria-hidden="true">{chars.map((c,i)=>i<step||c===" "?c:String.fromCharCode(65+(i*13+step*7)%26)).join("")}</span></span>
}
export function WordReveal({text}:Text){
 return <span aria-label={text}>{text.split(" ").map((word,i)=><span key={i} aria-hidden="true" style={{animationDelay:i*90+"ms"}} className="inline-block whitespace-pre motion-safe:animate-[vui-reveal_400ms_ease-out_both]">{word} </span>)}</span>
}
export function SpectrumLetters({text}:Text){
 return <span aria-label={text}>{Array.from(text).map((char,i)=><span aria-hidden="true" key={i} style={{color:`hsl(${i*47%360} 74% 45%)`,animationDelay:-i*120+"ms"}} className="motion-safe:animate-[vui-hue_7s_linear_infinite]">{char}</span>)}</span>
}
export function ShimmerText({text}:Text){
 return <span className="bg-linear-to-r from-foreground via-muted-foreground to-foreground bg-[length:250%_100%] bg-clip-text text-transparent motion-safe:animate-[vui-shimmer_2s_linear_infinite]">{text}</span>
}
export function UnderlinedText({text}:Text){return <span className="underline decoration-wavy decoration-2 underline-offset-4">{text}</span>}
export function HighlightText({text}:Text){return <mark className="rounded-sm bg-amber-200 px-1 text-neutral-950 motion-safe:animate-[vui-highlight_600ms_ease-out]">{text}</mark>}
export function AnnotatedText({text,label}:Text&{label:string}){
 return <span className="relative inline-block rounded-sm border border-current px-2 py-1"><span className="absolute top-full left-3/4 whitespace-nowrap text-xs motion-safe:animate-[vui-slide_400ms_ease-out]">↖ {label}</span>{text}</span>
}
export function CursorText({text}:Text){
 const [x,set]=useState(0)
 return <span onPointerMove={e=>{const r=e.currentTarget.getBoundingClientRect();set(100*(e.clientX-r.left)/r.width)}} style={{backgroundImage:`radial-gradient(circle at ${x}% 50%,#10b981, var(--vui-foreground) 40%)`}} className="inline-block bg-clip-text text-3xl font-semibold text-transparent">{text}</span>
}
export function TextComparison({before,after}:{before:string;after:string}){
 const [amount,set]=useState(50)
 return <div className="grid max-w-md gap-3"><div className="relative overflow-hidden rounded-lg border bg-muted p-4 text-xl">{before}<div className="absolute inset-0 bg-primary p-4 text-primary-foreground" style={{clipPath:`inset(0 ${100-amount}% 0 0)`}}>{after}</div></div><input type="range" aria-label="Reveal second text" value={amount} onChange={e=>set(+e.target.value)}/></div>
}
export function HoverCover({children}:{children:ReactNode}){
 return <span className="relative inline-block overflow-hidden rounded-sm bg-muted px-2 align-middle before:absolute before:inset-0 before:-translate-x-full before:bg-linear-to-r before:from-transparent before:via-emerald-400/40 before:to-transparent motion-safe:hover:before:animate-[vui-sweep_600ms_linear_infinite]">{children}</span>
}
export function CanvasHeading({text,color="#15976d"}:Text&{color?:string}){
 const canvas=useRef<HTMLCanvasElement>(null)
 useEffect(()=>{const el=canvas.current!,ctx=el.getContext("2d");if(!ctx)return;ctx.clearRect(0,0,900,160);ctx.font="bold 105px sans-serif";ctx.fillStyle=color;ctx.textAlign="center";ctx.fillText(text,450,117,860)},[text,color])
 return <canvas ref={canvas} aria-label={text} role="img" width={900} height={160} className="w-full max-w-lg">{text}</canvas>
}
export function PromptInput({placeholders,onSubmit}:{placeholders:string[];onSubmit:(text:string)=>void}){
 const index=useFrame(placeholders.length,2600,true),[value,set]=useState(""),[last,show]=useState("")
 return <form className="relative flex gap-2" onSubmit={e=>{e.preventDefault();if(!value.trim())return;onSubmit(value);show(value);set("")}}><input className="min-w-0 flex-1 rounded-md border p-2" aria-label="Prompt" value={value} onChange={e=>{show("");set(e.target.value)}} placeholder={placeholders[index]}/><Button>Send</Button>{last&&<span aria-hidden="true" className="pointer-events-none absolute top-2 left-2 max-w-[65%] truncate opacity-0 motion-safe:animate-[vui-vanish_450ms_ease-out]">{last}</span>}</form>
}
export function FluidSearch({label,onSearch}:{label:string;onSearch:(query:string)=>void}){
 const [open,set]=useState(false)
 return <form className="flex items-center rounded-full bg-muted p-1 focus-within:ring-2" onSubmit={e=>{e.preventDefault();onSearch(String(new FormData(e.currentTarget).get("q")??""))}}>
 <input className={"rounded-full bg-background motion-safe:transition-all "+(open?"w-48 max-w-[60vw] px-3 py-2":"w-0")} disabled={!open} aria-label={label} required name="q" onKeyDown={e=>{if(e.key==="Escape")set(false)}}/>
 {open?<Button key="submit" className="rounded-full">Search</Button>:<Button key="open" type="button" className="rounded-full" onClick={e=>{e.preventDefault();const input=e.currentTarget.form?.querySelector("input");set(true);requestAnimationFrame(()=>input?.focus())}}>Open search</Button>}</form>
}
export function StepLoader({steps,interval=1600}:{steps:string[];interval?:number}){
 const index=useFrame(Math.max(steps.length-1,0),interval,false)
 return <ol aria-label="Progress" className="grid gap-2">{steps.map((step,i)=><li key={i} aria-current={index===i?"step":undefined} className={index<i?"text-muted-foreground":"font-medium"}>{i<index?"✓ ":i===index?"→ ":""}{step}</li>)}</ol>
}
export function KeyDisplay({keys,onKey}:{keys:string[];onKey?:(key:string)=>void}){
 const [pressed,set]=useState("")
 useEffect(()=>{function down(e:KeyboardEvent){if(keys.includes(e.key))set(e.key)}function clear(){set("")}window.addEventListener("keydown",down);window.addEventListener("keyup",clear);window.addEventListener("blur",clear);return()=>{window.removeEventListener("keydown",down);window.removeEventListener("keyup",clear);window.removeEventListener("blur",clear)}},[keys])
 return <div className="flex flex-wrap gap-1">{keys.map(k=><Button key={k} variant={pressed===k?"default":"outline"} onClick={()=>onKey?.(k)} className="font-mono active:translate-y-0.5">{k}</Button>)}</div>
}
