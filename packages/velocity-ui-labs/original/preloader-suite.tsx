"use client"

import * as React from "react"
import { RotateCcw } from "lucide-react"

export type PreloaderStyle = "counter" | "curtain" | "pulse" | "terminal"

export interface PreloaderSuiteProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: PreloaderStyle
  brand?: string
}

/** Multi-style preloader showcase supporting percentage counter, split curtain reveal, orbital pulse and boot terminal log. */
export function PreloaderSuite({
  variant = "counter",
  brand = "VELOCITY UI",
  className,
  ...props
}: PreloaderSuiteProps) {
  const [pct, setPct] = React.useState(0)
  const [runId, setRunId] = React.useState(0)

  React.useEffect(() => {
    setPct(0)
    const timer = window.setInterval(() => {
      setPct((p) => {
        if (p >= 100) {
          window.clearInterval(timer)
          return 100
        }
        return p + 5
      })
    }, 65)
    return () => window.clearInterval(timer)
  }, [variant, runId])

  return (
    <div
      className={[
        "relative flex h-52 w-full max-w-md flex-col items-center justify-center overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950 p-6 text-white",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <button
        type="button"
        onClick={() => setRunId((r) => r + 1)}
        className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-md border border-neutral-800 bg-neutral-900 px-2 py-1 text-[10px] text-neutral-300 hover:bg-neutral-800"
      >
        <RotateCcw className="size-3" />
        Replay
      </button>

      {variant === "terminal" ? (
        <div className="w-full max-w-xs space-y-1 font-mono text-[11px] text-emerald-400">
          <p>&gt; booting {brand.toLowerCase()}...</p>
          {pct >= 30 ? <p>&gt; resolving registry graph...</p> : null}
          {pct >= 65 ? <p>&gt; indexing mcp tools...</p> : null}
          {pct >= 100 ? <p className="text-sky-300">&gt; ready (100%)</p> : null}
        </div>
      ) : variant === "pulse" ? (
        <div className="flex flex-col items-center gap-3">
          <div className="relative flex size-14 items-center justify-center">
            <span className="absolute inset-0 animate-ping rounded-full bg-sky-500/30" />
            <span className="size-5 rounded-full bg-sky-400" />
          </div>
          <span className="font-mono text-xs text-neutral-300">{pct}%</span>
        </div>
      ) : variant === "curtain" ? (
        <div className="text-center">
          <p className="text-lg font-extrabold tracking-widest">{brand}</p>
          <div className="mt-3 h-1 w-44 overflow-hidden rounded-full bg-neutral-800">
            <div className="h-full bg-sky-400 transition-all duration-100" style={{ width: `${pct}%` }} />
          </div>
        </div>
      ) : (
        <div className="text-center">
          <span className="font-mono text-4xl font-bold tracking-tighter text-sky-300">
            {String(pct).padStart(3, "0")}%
          </span>
          <p className="mt-1 text-[10px] uppercase tracking-[0.25em] text-neutral-400">{brand}</p>
        </div>
      )}
    </div>
  )
}
