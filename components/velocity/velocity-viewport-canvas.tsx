"use client"

import * as React from "react"

export interface VelocityViewportCanvasProps {
  children: React.ReactNode
  rootMargin?: string
  className?: string
  minHeight?: number | string
  requireWebGL?: boolean
  fallback?: React.ReactNode
}

function hasWebGLSupport(): boolean {
  if (typeof window === "undefined") return false
  try {
    const canvas = document.createElement("canvas")
    return !!(window.WebGLRenderingContext && (canvas.getContext("webgl2") || canvas.getContext("webgl")))
  } catch {
    return false
  }
}

export function VelocityViewportCanvas({
  children,
  rootMargin = "160px",
  className = "",
  minHeight = 220,
  requireWebGL = false,
  fallback,
}: VelocityViewportCanvasProps) {
  const hostRef = React.useRef<HTMLDivElement>(null)
  const [inView, setInView] = React.useState(false)
  const [supported, setSupported] = React.useState(true)

  React.useEffect(() => {
    if (requireWebGL) setSupported(hasWebGLSupport())
  }, [requireWebGL])

  React.useEffect(() => {
    const el = hostRef.current
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [rootMargin])

  return (
    <div
      ref={hostRef}
      className={`relative w-full overflow-hidden ${className}`}
      style={{ minHeight }}
    >
      {!supported ? (
        fallback ?? (
          <div className="flex h-full min-h-[220px] items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-950/80 p-4 text-xs text-zinc-400">
            Interactive 3D / WebGL preview requires WebGL support.
          </div>
        )
      ) : inView ? (
        children
      ) : null}
    </div>
  )
}
