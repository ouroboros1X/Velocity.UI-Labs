"use client"

import * as React from "react"

export function Tilt3DBadge() {
  const [rot, setRot] = React.useState({ rx: 0, ry: 0 })

  return (
    <div style={{ perspective: "600px" }} className="p-4">
      <div
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect()
          const ry = ((e.clientX - r.left) / r.width - 0.5) * 24
          const rx = -((e.clientY - r.top) / r.height - 0.5) * 24
          setRot({ rx, ry })
        }}
        onMouseLeave={() => setRot({ rx: 0, ry: 0 })}
        style={{ transform: `rotateX(${rot.rx}deg) rotateY(${rot.ry}deg)` }}
        className="w-56 rounded-2xl border border-emerald-500/40 bg-gradient-to-br from-zinc-900 to-zinc-800 p-4 text-white shadow-xl transition-transform duration-150"
      >
        <div className="text-[10px] font-mono uppercase tracking-widest text-emerald-400">Velocity Pass</div>
        <div className="mt-2 text-sm font-bold">Core Contributor</div>
        <div className="mt-3 font-mono text-[11px] text-zinc-400">#001 · 2026</div>
      </div>
    </div>
  )
}
