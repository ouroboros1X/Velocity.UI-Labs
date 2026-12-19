"use client"
import * as React from "react"
export interface GradientTextMotionProps extends React.HTMLAttributes<HTMLSpanElement>{text:string;colors?:string[];mode?:"sweep"|"mesh"|"conic";speed?:number}
export function GradientTextMotion({text,colors=["#fb7185","#c084fc","#38bdf8","#34d399"],mode="sweep",speed=6,className="",...props}:GradientTextMotionProps){
 const stops=colors.join(",")
 const background=mode==="conic"?`conic-gradient(from 0deg,${stops},${colors[0]})`:mode==="mesh"?`radial-gradient(at 20% 30%,${colors[0]},transparent 60%),radial-gradient(at 80% 20%,${colors[1]??colors[0]},transparent 55%),radial-gradient(at 50% 90%,${colors[2]??colors[0]},${colors[0]})`:`linear-gradient(110deg,${stops},${colors[0]})`
 return <span {...props} className={`inline-block bg-clip-text text-transparent ${className}`} style={{backgroundImage:background,backgroundSize:mode==="sweep"?"250% 100%":"180% 180%",animation:`velocity-gradient-text ${Math.max(.1,speed)}s ease-in-out infinite alternate`,...props.style}}>{text}<style>{`@keyframes velocity-gradient-text{from{background-position:0% 50%;filter:hue-rotate(0deg)}to{background-position:100% 50%;filter:hue-rotate(24deg)}}@media(prefers-reduced-motion:reduce){.gradient-text-motion{animation:none!important}}`}</style></span>
}
