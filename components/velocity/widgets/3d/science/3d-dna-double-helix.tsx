"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { Dna } from "lucide-react"
import {
  VelocityWidget,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

function HelixScene({ slowed }: { slowed: boolean }) {
  const ref = React.useRef<THREE.Group>(null)
  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * (slowed ? 0.35 : 1.15)
    }
  })

  const pairs = 10
  return (
    <group ref={ref} rotation={[0, 0, 0.25]}>
      {Array.from({ length: pairs }).map((_, i) => {
        const y = (i - (pairs - 1) / 2) * 0.22
        const a = i * 0.55
        const r = 0.48
        const x = Math.cos(a) * r
        const z = Math.sin(a) * r
        const isAT = i % 2 === 0
        return (
          <group key={i} position={[0, y, 0]}>
            <mesh position={[x, 0, z]}>
              <sphereGeometry args={[0.065, 10, 10]} />
              <meshStandardMaterial color={isAT ? "#38bdf8" : "#10b981"} emissive={isAT ? "#0284c7" : "#059669"} emissiveIntensity={0.4} />
            </mesh>
            <mesh position={[-x, 0, -z]}>
              <sphereGeometry args={[0.065, 10, 10]} />
              <meshStandardMaterial color={isAT ? "#a855f7" : "#f59e0b"} emissive={isAT ? "#7e22ce" : "#d97706"} emissiveIntensity={0.4} />
            </mesh>
            <mesh rotation={[0, -a, Math.PI / 2]}>
              <cylinderGeometry args={[0.018, 0.018, r * 2, 8]} />
              <meshBasicMaterial color="#475569" transparent opacity={0.7} />
            </mesh>
          </group>
        )
      })}
    </group>
  )
}

export interface ThreeDDnaDoubleHelixProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDDnaDoubleHelix({
  surface = "obsidian",
  className,
}: ThreeDDnaDoubleHelixProps) {
  const [slowed, setSlowed] = React.useState(false)

  return (
    <VelocityWidget
      size="sm"
      surface={surface}
      onPointerEnter={() => setSlowed(true)}
      onPointerLeave={() => setSlowed(false)}
      className={cn("p-3.5 justify-between overflow-hidden", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Dna className="size-3.5 text-sky-400" />
          <span className="text-[11px] font-medium text-neutral-400">Helix</span>
        </div>
        <span className="text-[10px] font-mono text-sky-400">A-T · C-G</span>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 0, 2.7]} fov={42} ariaLabel="3D DNA Double Helix">
          <VelocityStudioLights accentColor="#38bdf8" />
          <HelixScene slowed={slowed} />
        </Velocity3DCanvas>
      </div>
    </VelocityWidget>
  )
}
