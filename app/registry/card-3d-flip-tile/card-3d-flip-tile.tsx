"use client"
import * as React from "react"
export function Card3DFlipTile() {
  const [flipped, setFlipped] = React.useState(false)
  return (
    <div style={{ perspective: "700px" }} className="p-4">
      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        style={{ transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)", transformStyle: "preserve-3d" }}
        className="relative h-28 w-48 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-xs font-semibold transition-transform duration-500 shadow-md"
      >
        {flipped ? "Back: API Key Ready" : "Front: Click to Flip"}
      </button>
    </div>
  )
}
