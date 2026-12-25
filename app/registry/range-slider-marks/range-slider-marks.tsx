"use client"

import * as React from "react"

const MARKS = [0, 25, 50, 75, 100]

export function RangeSliderMarks() {
  const [val, setVal] = React.useState(50)

  return (
    <div className="w-full max-w-sm space-y-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-zinc-950 dark:text-zinc-50">
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-zinc-500">Traffic Allocation</span>
        <span className="font-mono font-semibold">{val}%</span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        step={5}
        value={val}
        aria-label="Traffic allocation percentage"
        onChange={(e) => setVal(Number(e.target.value))}
        className="w-full accent-zinc-900 dark:accent-zinc-100"
      />
      <div className="flex justify-between">
        {MARKS.map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setVal(m)}
            className={`font-mono text-[11px] transition ${val === m ? "font-bold text-emerald-500" : "text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"}`}
          >
            {m}%
          </button>
        ))}
      </div>
    </div>
  )
}
