"use client"

import * as React from "react"

export interface WatermarkProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "content"> {
  content: string | readonly string[]
  rotate?: number
  gap?: readonly [number, number]
  fontSize?: number
  color?: string
  opacity?: number
  zIndex?: number
  children?: React.ReactNode
}

/** Tiled rotated watermark overlay rendered on HiDPI canvas with MutationObserver integrity protection. */
export function Watermark({
  content,
  rotate = -22,
  gap = [96, 84],
  fontSize = 14,
  color,
  opacity = 0.14,
  zIndex = 20,
  className,
  style,
  children,
  ...props
}: WatermarkProps) {
  const hostRef = React.useRef<HTMLDivElement>(null)
  const overlayRef = React.useRef<HTMLDivElement>(null)
  const lines = React.useMemo(() => (Array.isArray(content) ? content : [content]), [content])

  const paintPattern = React.useCallback(() => {
    const overlay = overlayRef.current
    if (!overlay) return
    const ratio = Math.min(2, window.devicePixelRatio || 1)
    const isDark = document.documentElement.classList.contains("dark") || window.matchMedia("(prefers-color-scheme: dark)").matches
    const fill = color ?? (isDark ? "rgba(255,255,255,0.85)" : "rgba(15,23,42,0.85)")

    const canvas = document.createElement("canvas")
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    ctx.font = `500 ${fontSize}px ui-sans-serif, system-ui, sans-serif`
    const maxW = Math.max(60, ...lines.map((l) => ctx.measureText(l).width))
    const blockH = lines.length * (fontSize * 1.4)
    const tileW = Math.ceil(maxW + gap[0])
    const tileH = Math.ceil(blockH + gap[1])

    canvas.width = tileW * ratio
    canvas.height = tileH * ratio
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    ctx.translate(tileW / 2, tileH / 2)
    ctx.rotate((rotate * Math.PI) / 180)
    ctx.font = `500 ${fontSize}px ui-sans-serif, system-ui, sans-serif`
    ctx.fillStyle = fill
    ctx.globalAlpha = Math.max(0.02, Math.min(1, opacity))
    ctx.textAlign = "center"
    ctx.textBaseline = "middle"

    lines.forEach((line, idx) => {
      const y = (idx - (lines.length - 1) / 2) * fontSize * 1.4
      ctx.fillText(line, 0, y)
    })

    const url = canvas.toDataURL()
    overlay.style.backgroundImage = `url(${url})`
    overlay.style.backgroundSize = `${tileW}px ${tileH}px`
    overlay.style.backgroundRepeat = "repeat"
  }, [lines, rotate, gap[0], gap[1], fontSize, color, opacity])

  React.useEffect(() => {
    paintPattern()
    const host = hostRef.current
    if (!host) return
    const obs = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.target === overlayRef.current || Array.from(m.removedNodes).includes(overlayRef.current as Node)) {
          paintPattern()
        }
      }
    })
    obs.observe(host, { childList: true, attributes: true, subtree: true })
    return () => obs.disconnect()
  }, [paintPattern])

  return (
    <div
      ref={hostRef}
      className={["relative overflow-hidden", className].filter(Boolean).join(" ")}
      style={style}
      {...props}
    >
      <div className="relative z-10">{children}</div>
      <div
        ref={overlayRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none"
        style={{ zIndex }}
      />
    </div>
  )
}
