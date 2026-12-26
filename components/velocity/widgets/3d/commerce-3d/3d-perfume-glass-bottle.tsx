"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { Sparkles } from "lucide-react"
import {
  VelocityWidget,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

function BottleScene({ tilt }: { tilt: { x: number; y: number } }) {
  const ref = React.useRef<THREE.Group>(null)
  const liqRef = React.useRef<THREE.Mesh>(null)

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y = THREE.MathUtils.lerp(ref.current.rotation.y, 0.3 + tilt.x * 0.45, delta * 6)
      ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, tilt.y * 0.25, delta * 6)
    }
    if (liqRef.current) {
      liqRef.current.rotation.z = THREE.MathUtils.lerp(liqRef.current.rotation.z, -tilt.x * 0.2, delta * 6)
    }
  })

  return (
    <group ref={ref}>
      {/* Outer crystal glass */}
      <mesh position={[0, -0.1, 0]}>
        <boxGeometry args={[1.08, 1.25, 0.62]} />
        <meshStandardMaterial color="#e2e8f0" transparent opacity={0.26} roughness={0.08} metalness={0.2} />
      </mesh>
      {/* Colored amber perfume */}
      <mesh ref={liqRef} position={[0, -0.25, 0]}>
        <boxGeometry args={[0.9, 0.85, 0.46]} />
        <meshStandardMaterial color="#f59e0b" emissive="#d97706" emissiveIntensity={0.35} roughness={0.15} />
      </mesh>
      {/* Metallic nozzle collar */}
      <mesh position={[0, 0.6, 0]}>
        <cylinderGeometry args={[0.16, 0.16, 0.18, 20]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.95} roughness={0.12} />
      </mesh>
      {/* Obsidian cap */}
      <mesh position={[0, 0.84, 0]}>
        <boxGeometry args={[0.42, 0.32, 0.42]} />
        <meshStandardMaterial color="#0f172a" metalness={0.65} roughness={0.25} />
      </mesh>
    </group>
  )
}

export interface ThreeDPerfumeGlassBottleProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDPerfumeGlassBottle({
  surface = "obsidian",
  className,
}: ThreeDPerfumeGlassBottleProps) {
  const [tilt, setTilt] = React.useState({ x: 0, y: 0 })

  return (
    <VelocityWidget
      size="sm"
      surface={surface}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        setTilt({
          x: ((e.clientX - r.left) / r.width) * 2 - 1,
          y: ((e.clientY - r.top) / r.height) * 2 - 1,
        })
      }}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
      className={cn("p-3.5 justify-between overflow-hidden", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Sparkles className="size-3.5 text-amber-400" />
          <span className="text-[11px] font-medium text-neutral-400">Noir 01 · 100ml</span>
        </div>
        <span className="text-xs font-semibold tabular-nums text-neutral-900 dark:text-white">$140</span>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 0.1, 2.75]} fov={40} ariaLabel="3D Perfume Glass Bottle">
          <VelocityStudioLights accentColor="#f59e0b" />
          <BottleScene tilt={tilt} />
        </Velocity3DCanvas>
      </div>
    </VelocityWidget>
  )
}
