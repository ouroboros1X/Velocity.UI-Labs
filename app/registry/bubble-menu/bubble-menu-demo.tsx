"use client"
import * as React from "react"
import { BubbleMenu } from "@/components/spectrumui/bubble-menu"
export default function BubbleMenuDemo() {
  const [last, setLast] = React.useState("Choose an action")
  return <div className="grid min-h-72 w-full place-items-center rounded-xl border border-border bg-muted/20 p-10">
    <div className="flex flex-col items-center gap-16"><BubbleMenu label="Toggle quick actions" radius={108} onSelect={item => setLast(item.label)} items={[{id:"create",label:"Create",icon:"✦"},{id:"search",label:"Search",icon:"⌕"},{id:"share",label:"Share",icon:"↗"},{id:"save",label:"Save",icon:"♡"},{id:"settings",label:"Settings",icon:"⚙"},{id:"help",label:"Help",icon:"?"}]} /><p aria-live="polite" className="text-sm text-muted-foreground">{last}</p></div>
  </div>
}
