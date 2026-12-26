"use client"

import * as React from "react"
import * as THREE from "three"
import type {} from "@react-three/fiber"
import { cn } from "@/lib/utils"
import { useMounted } from "./hooks"

const LazyR3FCanvas = React.lazy(() =>
  import("@react-three/fiber").then((mod) => ({ default: mod.Canvas }))
)

export interface VelocityStudioLightsProps {
  intensity?: number
  accentColor?: string
}

/**
 * Balanced studio lighting rig for metallic, frosted-glass, and dark obsidian 3D widgets.
 */
export function VelocityStudioLights({
  intensity = 1,
  accentColor = "#34d399",
}: VelocityStudioLightsProps) {
  return (
    <>
      <ambientLight intensity={0.65 * intensity} />
      <directionalLight
        position={[4, 6, 5]}
        intensity={1.35 * intensity}
        color="#ffffff"
      />
      <directionalLight
        position={[-5, -3, -4]}
        intensity={0.6 * intensity}
        color={accentColor}
      />
      <pointLight position={[0, 3, 4]} intensity={0.8 * intensity} color="#e2e8f0" />
    </>
  )
}

export interface Velocity3DCanvasProps {
  children: React.ReactNode
  cameraPosition?: [number, number, number]
  fov?: number
  frameloop?: "always" | "demand" | "never"
  className?: string
  fallbackClassName?: string
  rootMargin?: string
  ariaLabel?: string
}

function canUseWebGL(): boolean {
  if (typeof window === "undefined") return false
  try {
    const canvas = document.createElement("canvas")
    return Boolean(
      canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl")
    )
  } catch {
    return false
  }
}

/**
 * Viewport-aware, SSR-safe React Three Fiber canvas boundary.
 * Only mounts the WebGL context when near/inside the viewport and cleanly
 * disposes GPU resources when scrolled away to stay under browser WebGL limits.
 */
export function Velocity3DCanvas({
  children,
  cameraPosition = [0, 0, 4.2],
  fov = 42,
  frameloop = "always",
  className,
  fallbackClassName,
  rootMargin = "160px",
  ariaLabel = "Interactive 3D scene",
}: Velocity3DCanvasProps) {
  const mounted = useMounted()
  const containerRef = React.useRef<HTMLDivElement>(null)
  const glRef = React.useRef<THREE.WebGLRenderer | null>(null)
  const [inView, setInView] = React.useState(false)
  const [webglReady, setWebglReady] = React.useState(true)

  React.useEffect(() => {
    if (!mounted) return
    setWebglReady(canUseWebGL())

    const el = containerRef.current
    if (!el) return

    const rect = el.getBoundingClientRect()
    const pad = 160
    if (rect.top < window.innerHeight + pad && rect.bottom > -pad) {
      setInView(true)
    }

    if (typeof IntersectionObserver === "undefined") {
      setInView(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setInView(entry.isIntersecting)
        }
      },
      { rootMargin, threshold: 0.01 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [mounted, rootMargin])

  React.useEffect(() => {
    if (inView) return
    const renderer = glRef.current
    if (renderer) {
      try {
        renderer.dispose()
        renderer.getContext()?.getExtension("WEBGL_lose_context")?.loseContext()
      } catch {
        // Ignore cleanup errors on already-lost contexts
      }
      glRef.current = null
    }
  }, [inView])

  React.useEffect(() => {
    return () => {
      const renderer = glRef.current
      if (renderer) {
        try {
          renderer.dispose()
          renderer.getContext()?.getExtension("WEBGL_lose_context")?.loseContext()
        } catch {
          // Ignore cleanup errors
        }
        glRef.current = null
      }
    }
  }, [])

  const fallback = (
    <div
      className={cn(
        "h-full w-full rounded-[inherit] bg-[radial-gradient(circle_at_35%_30%,rgba(16,185,129,0.22),rgba(15,23,42,0.18)_55%,transparent_80%)]",
        fallbackClassName
      )}
    />
  )

  return (
    <div
      ref={containerRef}
      aria-label={ariaLabel}
      className={cn("relative h-full w-full select-none", className)}
    >
      {mounted && inView && webglReady ? (
        <React.Suspense fallback={fallback}>
          <LazyR3FCanvas
            dpr={[1, 2]}
            frameloop={frameloop}
            camera={{ position: cameraPosition, fov }}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: "high-performance",
            }}
            onCreated={({ gl }) => {
              glRef.current = gl
            }}
            style={{ width: "100%", height: "100%", display: "block" }}
          >
            {children}
          </LazyR3FCanvas>
        </React.Suspense>
      ) : (
        fallback
      )}
    </div>
  )
}
