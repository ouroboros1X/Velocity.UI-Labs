"use client"

import * as React from "react"

export function Cube3DSpinner() {
  const [angle, setAngle] = React.useState(25)

  return (
    <div className="flex flex-col items-center gap-4 p-4">
      <div style={{ perspective: "500px" }}>
        <button
          type="button"
          onClick={() => setAngle((a) => a + 45)}
          aria-label="Rotate 3D cube"
          style={{ transform: `rotateX(20deg) rotateY(${angle}deg)`, transformStyle: "preserve-3d" }}
          className="h-16 w-16 rounded-xl border border-emerald-500/50 bg-emerald-500/15 text-xs font-bold text-emerald-600 dark:text-emerald-400 transition-transform duration-300 shadow-lg"
        >
          3D
        </button>
      </div>
      <span className="text-[11px] text-zinc-500">Click cube to rotate ({angle}°)</span>
    </div>
  )
}
