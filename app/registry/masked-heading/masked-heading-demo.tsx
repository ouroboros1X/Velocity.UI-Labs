"use client"
import * as React from "react"
import { MaskedHeading } from "@/components/spectrumui/masked-heading"
export default function MaskedHeadingDemo() {
  const [replay, setReplay] = React.useState(0)
  const [image, setImage] = React.useState(false)
  return <div className="w-full space-y-6">
    <div className="flex flex-wrap gap-2">
      <button type="button" onClick={() => setReplay(x => x + 1)} className="rounded-md border border-border px-3 py-1.5 text-sm hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500">Replay reveal</button>
      <button type="button" onClick={() => setImage(x => !x)} className="rounded-md border border-border px-3 py-1.5 text-sm hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500">{image ? "Use color mesh" : "Use image fill"}</button>
    </div>
    <div className="grid min-h-56 place-items-center rounded-xl border border-border bg-muted/30 p-8 text-center">
      <MaskedHeading key={replay} replayKey={replay} text="Ideas shaped by motion" level={2} imageSrc={image ? "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1200&q=85" : undefined} className="max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl" />
    </div>
  </div>
}
