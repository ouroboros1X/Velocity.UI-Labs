"use client"

import * as React from "react"
import { ShatterType, type ShatterTypeHandle } from "@/components/spectrumui/shatter-type"

export default function ShatterTypeDemo() {
  const shards = React.useRef<ShatterTypeHandle>(null)
  return <div className="flex min-h-80 flex-col items-center justify-center overflow-hidden bg-neutral-950 px-5 py-7 text-white"><ShatterType shardRef={shards} text="Shatter" colors={["#f8fafc", "#cbd5e1"]} accentColor="#fb923c" /><button type="button" className="rounded-md border border-white/20 px-3 py-1 text-xs" onClick={() => shards.current?.assemble()}>Assemble</button></div>
}
