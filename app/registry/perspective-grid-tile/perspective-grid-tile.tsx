"use client"

import * as React from "react"

export function PerspectiveGridTile() {
  const [active, setActive] = React.useState<number | null>(null)

  return (
    <div className="flex w-full items-center justify-center p-4" style={{ perspective: "700px" }}>
      <div
        className="grid grid-cols-3 gap-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-3 shadow-lg"
        style={{ transform: "rotateX(22deg) rotateZ(-10deg)", transformStyle: "preserve-3d" }}
      >
        {Array.from({ length: 9 }).map((_, idx) => (
          <button
            key={idx}
            type="button"
            aria-label={`Grid tile ${idx + 1}`}
            onMouseEnter={() => setActive(idx)}
            onMouseLeave={() => setActive(null)}
            onClick={() => setActive(idx)}
            style={{
              transform: active === idx ? "translateZ(18px)" : "translateZ(0px)",
            }}
            className={`h-12 w-12 rounded-lg border transition-all duration-200 ${
              active === idx
                ? "border-emerald-500 bg-emerald-500/20 shadow-md"
                : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900"
            }`}
          />
        ))}
      </div>
    </div>
  )
}
