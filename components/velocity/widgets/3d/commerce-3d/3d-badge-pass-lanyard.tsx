"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { BadgeCheck } from "lucide-react"
import {
  VelocityWidget,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

function LanyardScene({ impulse }: { impulse: number }) {
  const pivotRef = React.useRef<THREE.Group>(null)

  useFrame(({ clock }) => {
    if (!pivotRef.current) return
    const t = clock.elapsedTime
    const swing = Math.sin(t * 1.9) * (0.14 + impulse * 0.1)
    pivotRef.current.rotation.z = swing
    pivotRef.current.rotation.y = Math.sin(t * 0.85) * 0.28
  })

  return (
    <group ref={pivotRef} position={[0, 0.9, 0]}>
      {/* Strap cord */}
      <mesh position={[0, -0.32, 0]}>
        <boxGeometry args={[0.14, 0.65, 0.03]} />
        <meshStandardMaterial color="#10b981" roughness={0.5} />
      </mesh>
      {/* Metal clip */}
      <mesh position={[0, -0.66, 0]}>
        <boxGeometry args={[0.24, 0.12, 0.08]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.18} />
      </mesh>
      {/* Pass card */}
      <mesh position={[0, -1.25, 0]}>
        <boxGeometry args={[1.0, 1.15, 0.05]} />
        <meshStandardMaterial color="#0f172a" metalness={0.6} roughness={0.28} />
      </mesh>
      {/* Velocity emblem */}
      <mesh position={[0, -1.2, 0.032]}>
        <octahedronGeometry args={[0.22, 0]} />
        <meshStandardMaterial color="#34d399" emissive="#10b981" emissiveIntensity={0.45} />
      </mesh>
    </group>
  )
}

export interface ThreeDBadgePassLanyardProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDBadgePassLanyard({
  surface = "obsidian",
  className,
}: ThreeDBadgePassLanyardProps) {
  const [impulse, setImpulse] = React.useState(0)

  return (
    <VelocityWidget
      size="sm"
      surface={surface}
      onClick={() => setImpulse((i) => (i + 1) % 3)}
      className={cn("p-3.5 justify-between overflow-hidden cursor-pointer", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <BadgeCheck className="size-3.5 text-emerald-400" />
          <span className="text-[11px] font-medium text-neutral-400">VIP Pass</span>
        </div>
        <span className="text-[10px] font-mono text-emerald-400">@velocityui</span>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, -0.25, 2.75]} fov={40} ariaLabel="3D Badge Pass Lanyard">
          <VelocityStudioLights accentColor="#10b981" />
          <LanyardScene impulse={impulse} />
        </Velocity3DCanvas>
      </div>
    </VelocityWidget>
  )
}
