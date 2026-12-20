"use client"

import { useEffect, useRef, type ReactNode } from "react"

export type SparklesProps = {
  children?: ReactNode
  count?: number
  color?: string
  className?: string
}

export function Sparkles({ children = "Velocity", count = 90, color = "#ffb579", className = "" }: SparklesProps) {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const element = canvas.current
    const ctx = element?.getContext("2d")
    if (!element || !ctx) return
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let frame = 0, width = 0, height = 0
    const particles = Array.from({ length: Math.max(0, Math.min(300, count)) }, (_, i) => {
      const random = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) }
      return { x: random(i + 1), y: random(i + 401), size: .5 + random(i + 801) * 1.5, phase: random(i + 1201) * Math.PI * 2 }
    })
    function draw(time: number) {
      if (!ctx) return
      ctx.clearRect(0, 0, width, height)
      ctx.fillStyle = color
      for (const p of particles) {
        const alpha = .15 + .7 * (1 + Math.sin(time / 650 + p.phase)) / 2
        ctx.globalAlpha = alpha
        const x = p.x * width, y = p.y * height
        ctx.beginPath()
        ctx.arc(x, y, p.size, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1
      if (!motion.matches) frame = requestAnimationFrame(draw)
    }
    function resize() {
      if (!element || !ctx) return
      const box = element.getBoundingClientRect(), ratio = Math.min(window.devicePixelRatio || 1, 2)
      width = box.width; height = box.height
      element.width = width * ratio; element.height = height * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(draw)
    }
    const observer = new ResizeObserver(resize)
    observer.observe(element)
    motion.addEventListener("change", resize)
    resize()
    return () => { cancelAnimationFrame(frame); observer.disconnect(); motion.removeEventListener("change", resize) }
  }, [count, color])
  return (
    <span className={className} style={{ position:"relative", display:"inline-flex", flexDirection:"column", alignItems:"center", paddingBottom:"2.5rem" }}>
      <span style={{ fontSize:"clamp(2rem, 8vw, 5rem)", fontWeight:750, letterSpacing:"-.06em", lineHeight:1.1 }}>{children}</span>
      <span aria-hidden="true" style={{ position:"absolute", top:"55%", width:"85%", height:1, background:`linear-gradient(90deg,transparent,${color},transparent)` }} />
      <canvas ref={canvas} aria-hidden="true" style={{ position:"absolute", pointerEvents:"none", top:"57%", width:"100%", height:"45%" }} />
    </span>
  )
}

export default Sparkles
