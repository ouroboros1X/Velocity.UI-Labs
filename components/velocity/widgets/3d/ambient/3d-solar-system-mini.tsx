"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { Orbit, Play, Pause } from "lucide-react"
import {
  VelocityWidget,
  VelocityWidgetAction,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

const PLANETS = [
  { r: 0.65, size: 0.09, speed: 1.6, color: "#38bdf8" },
  { r: 1.0, size: 0.12, speed: 1.0, color: "#10b981" },
  { r: 1.38, size: 0.1, speed: 0.65, color: "#f97316" },
]

function SolarScene({ paused, speedMul }: { paused: boolean; speedMul: number }) {
  const planetRefs = React.useRef<(THREE.Mesh | null)[]>([])
  const angleRef = React.useRef(0)

  useFrame((_, delta) => {
    if (paused) return
    angleRef.current += delta * speedMul
    PLANETS.forEach((p, idx) => {
      const m = planetRefs.current[idx]
      if (m) {
        const a = angleRef.current * p.speed + idx * 1.9
        m.position.set(Math.cos(a) * p.r, 0, Math.sin(a) * p.r)
      }
    })
  })

  return (
    <group rotation={[0.45, 0, 0.1]}>
      <mesh>
        <sphereGeometry args={[0.28, 24, 24]} />
        <meshStandardMaterial color="#fbbf24" emissive="#f59e0b" emissiveIntensity={1.1} />
      </mesh>
      {PLANETS.map((p, idx) => (
        <React.Fragment key={p.r}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[p.r - 0.008, p.r + 0.008, 48]} />
            <meshBasicMaterial color="#475569" transparent opacity={0.45} side={THREE.DoubleSide} />
          </mesh>
          <mesh
            ref={(el) => {
              planetRefs.current[idx] = el
            }}
            position={[p.r, 0, 0]}
          >
            <sphereGeometry args={[p.size, 16, 16]} />
            <meshStandardMaterial color={p.color} roughness={0.35} />
          </mesh>
        </React.Fragment>
      ))}
    </group>
  )
}

export interface ThreeDSolarSystemMiniProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDSolarSystemMini({
  surface = "obsidian",
  className,
}: ThreeDSolarSystemMiniProps) {
  const [paused, setPaused] = React.useState(false)
  const [fast, setFast] = React.useState(false)

  return (
    <VelocityWidget
      size="md"
      surface={surface}
      className={cn("p-4 justify-between overflow-hidden", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-medium text-neutral-400">
          <Orbit className="size-3.5 text-amber-400" />
          <span>Orbital Orrery</span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setFast((f) => !f)}
            className="rounded-md bg-black/[0.06] dark:bg-white/10 px-2 py-0.5 text-[10px] font-mono text-neutral-300"
          >
            {fast ? "3×" : "1×"}
          </button>
          <VelocityWidgetAction
            aria-label={paused ? "Resume orbit" : "Pause orbit"}
            className="size-6"
            onClick={() => setPaused((p) => !p)}
          >
            {paused ? <Play className="size-3" /> : <Pause className="size-3" />}
          </VelocityWidgetAction>
        </div>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 1.4, 2.7]} fov={40} ariaLabel="3D Solar System Mini">
          <VelocityStudioLights accentColor="#fbbf24" />
          <SolarScene paused={paused} speedMul={fast ? 3 : 1} />
        </Velocity3DCanvas>
      </div>
    </VelocityWidget>
  )
}
