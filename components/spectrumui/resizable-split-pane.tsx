"use client"

import * as React from "react"
import { GripVertical } from "lucide-react"

export interface ResizableSplitPaneProps {
  initialRatio?: number
  className?: string
}

export function ResizableSplitPane({ initialRatio = 45, className = "" }: ResizableSplitPaneProps) {
  const [ratio, setRatio] = React.useState(initialRatio)
  const containerRef = React.useRef<HTMLDivElement>(null)
  const dragging = React.useRef(false)

  React.useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!dragging.current || !containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      const pct = ((e.clientX - rect.left) / rect.width) * 100
      setRatio(Math.min(80, Math.max(20, Math.round(pct))))
    }
    const onUp = () => {
      dragging.current = false
    }
    window.addEventListener("mousemove", onMove)
    window.addEventListener("mouseup", onUp)
    return () => {
      window.removeEventListener("mousemove", onMove)
      window.removeEventListener("mouseup", onUp)
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className={`flex h-36 w-full max-w-md overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 select-none shadow-sm ${className}`}
    >
      <div
        className="flex flex-col items-center justify-center bg-zinc-50 dark:bg-zinc-900/60 p-3 text-xs"
        style={{ width: `${ratio}%` }}
      >
        <span className="font-semibold text-zinc-800 dark:text-zinc-200">Sidebar</span>
        <span className="font-mono text-[11px] text-zinc-500">{ratio}%</span>
      </div>
      <button
        type="button"
        aria-label="Resize split panels"
        onMouseDown={() => {
          dragging.current = true
        }}
        className="flex w-3 shrink-0 cursor-col-resize items-center justify-center border-x border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
      >
        <GripVertical className="w-3 h-3" />
      </button>
      <div className="flex flex-1 flex-col items-center justify-center p-3 text-xs">
        <span className="font-semibold text-zinc-800 dark:text-zinc-200">Workspace</span>
        <span className="font-mono text-[11px] text-zinc-500">{100 - ratio}%</span>
      </div>
    </div>
  )
}
