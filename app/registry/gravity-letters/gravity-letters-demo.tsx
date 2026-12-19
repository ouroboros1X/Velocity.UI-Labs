"use client"

import * as React from "react"
import { GravityLetters, type GravityLettersHandle } from "@/components/spectrumui/gravity-letters"

export default function GravityLettersDemo() {
  const control = React.useRef<GravityLettersHandle>(null)
  return <div className="flex min-h-80 flex-col items-center justify-center gap-3 overflow-hidden px-5 py-8 text-neutral-950 dark:text-white"><GravityLetters grainRef={control} text="MAKE IT MOVE" colors={["#e5e7eb", "#fb923c"]} /><button type="button" className="rounded-md border border-neutral-400/40 px-3 py-1 text-xs" onClick={() => control.current?.rebuild()}>Rebuild letters</button></div>
}
