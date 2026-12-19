"use client"

import { useState } from "react"
import { AnimatedSwitch } from "@/components/spectrumui/animated-switch"

export function Ticket() {
  return (
    <div className="v-ticket">
      <div>
        <b>Studio</b>
        <span>®</span>
      </div>
      <div className="v-ticket-lines" />
      <footer>
        <span>
          ACCESS PASS
          <br />
          NO. 00024
        </span>
        <i />
      </footer>
    </div>
  )
}

export function Pass() {
  const [enabled, set] = useState(true)
  const [[x, y], move] = useState([0, 0])
  return (
    <div className="w-full max-w-sm" style={{ perspective: 800 }}>
      <div
        className="relative overflow-hidden rounded-2xl transition-transform duration-150"
        style={{ transform: enabled ? "rotateY(" + x * 26 + "deg) rotateX(" + -y * 26 + "deg)" : "none" }}
        onPointerLeave={() => move([0, 0])}
        onPointerMove={(e) => {
          const b = e.currentTarget.getBoundingClientRect()
          move([(e.clientX - b.left) / b.width - 0.5, (e.clientY - b.top) / b.height - 0.5])
        }}
      >
        <Ticket />
        {enabled && (
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at " +
                (50 + x * 100) +
                "% " +
                (50 + y * 100) +
                "%, #fff5, transparent 66%)",
            }}
          />
        )}
      </div>
      <div className="mt-6 flex items-center justify-between text-sm">
        Follow pointer
        <AnimatedSwitch label="Follow pointer" checked={enabled} onCheckedChange={set} />
      </div>
    </div>
  )
}
