"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { Moon } from "lucide-react"
import {
  VelocityWidget,
  Velocity3DCanvas,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

const PHASES = [
  { name: "Waning Gibbous", pct: 74, angle: 0.7 },
  { name: "Full Moon", pct: 100, angle: 0.0 },
  { name: "Waxing Crescent", pct: 28, angle: 2.2 },
  { name: "First Quarter", pct: 50, angle: 1.55 },
]

function MoonOrbScene({ angle }: { angle: number }) {
  const moonRef = React.useRef<THREE.Mesh>(null)
  const lightRef = React.useRef<THREE.DirectionalLight>(null)

  useFrame((_, delta) => {
    if (moonRef.current) moonRef.current.rotation.y += delta * 0.18
    if (lightRef.current) {
      lightRef.current.position.set(Math.sin(angle) * 5, 1.5, Math.cos(angle) * 5)
    }
  })

  return (
    <group>
      <ambientLight intensity={0.14} />
      <directionalLight ref={lightRef} position={[3, 1.5, 4]} intensity={2.2} color="#f8fafc" />
      <mesh ref={moonRef}>
        <sphereGeometry args={[0.96, 36, 36]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.85} metalness={0.05} />
      </mesh>
    </group>
  )
}

export interface ThreeDLunarPhaseOrbProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDLunarPhaseOrb({
  surface = "obsidian",
  className,
}: ThreeDLunarPhaseOrbProps) {
  const [idx, setIdx] = React.useState(0)
  const phase = PHASES[idx]

  return (
    <VelocityWidget
      size="sm"
      surface={surface}
      onClick={() => setIdx((i) => (i + 1) % PHASES.length)}
      className={cn("p-3.5 justify-between overflow-hidden cursor-pointer", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Moon className="size-3.5 text-slate-300" />
          <span className="text-[11px] font-medium text-neutral-400">Lunar</span>
        </div>
        <span className="text-[10px] font-mono tabular-nums text-neutral-300">
          {phase.pct}% lit
        </span>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 0, 2.7]} fov={40} ariaLabel="3D Lunar Phase Orb">
          <MoonOrbScene angle={phase.angle} />
        </Velocity3DCanvas>
      </div>

      <div className="flex items-center justify-between text-[10px]">
        <span className="font-medium text-neutral-900 dark:text-white truncate">
          {phase.name}
        </span>
        <span className="text-neutral-400 shrink-0">Tap cycle</span>
      </div>
    </VelocityWidget>
  )
}
