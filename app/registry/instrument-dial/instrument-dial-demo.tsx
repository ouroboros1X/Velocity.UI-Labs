"use client"

import * as React from "react"
import { InstrumentDial } from "@/components/spectrumui/instrument-dial"

export default function InstrumentDialDemo() {
  const [val, setVal] = React.useState(74)

  return (
    <div className="flex flex-col items-center gap-4">
      <InstrumentDial label="Throughput" value={val} max={100} unit="%" />
      <input
        type="range"
        min={0}
        max={100}
        value={val}
        aria-label="Throughput value"
        onChange={(e) => setVal(Number(e.target.value))}
        className="w-44 accent-sky-500"
      />
    </div>
  )
}
