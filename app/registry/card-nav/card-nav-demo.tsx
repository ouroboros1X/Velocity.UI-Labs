"use client"
import { CardNav } from "@/components/spectrumui/card-nav"
export default function CardNavDemo() {
  return <div className="relative min-h-72 w-full rounded-xl border border-border bg-muted/20 p-5 pt-10">
    <CardNav brand={<span>Velocity <span className="text-orange-500">/</span> Studio</span>} groups={[
      {id:"build",title:"Build",description:"Tools for shipping polished interfaces.",links:[{label:"Components",href:"#components"},{label:"Patterns",href:"#patterns"}]},
      {id:"learn",title:"Learn",description:"Guides for your next project.",links:[{label:"Documentation",href:"#docs"},{label:"Examples",href:"#examples"}]},
      {id:"community",title:"Community",description:"Meet people making with Velocity.",links:[{label:"Showcase",href:"#showcase"},{label:"Updates",href:"#updates"}]},
    ]} />
    <p className="mt-36 text-center text-xs text-muted-foreground">Open Explore to browse grouped navigation links.</p>
  </div>
}
