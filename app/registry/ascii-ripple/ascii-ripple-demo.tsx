"use client"

import * as React from "react"
import { AsciiRipple, type AsciiRippleHandle } from "@/components/spectrumui/ascii-ripple"

export default function AsciiRippleDemo() {
  const surface = React.useRef<AsciiRippleHandle>(null)
  return <div className="flex min-h-72 flex-col gap-3 overflow-hidden bg-neutral-950 p-4 text-orange-100">
    <AsciiRipple rippleRef={surface} text="LET THE SURFACE SPEAK ·" rippleColor="#fed7aa" troughColor="#9a3412" className="flex-1" />
    <button type="button" className="self-end rounded-md border border-white/15 px-3 py-1 text-xs" onClick={() => surface.current?.calm()}>Calm the surface</button>
  </div>
}
