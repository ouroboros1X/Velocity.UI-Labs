"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { Satellite } from "lucide-react"
import {
  VelocityWidget,
  VelocityWidgetBadge,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

function SatelliteScene() {
  const satRef = React.useRef<THREE.Group>(null)

  useFrame(({ clock }) => {
    const t = clock.elapsedTime * 0.7
    if (satRef.current) {
      satRef.current.position.set(Math.cos(t) * 1.45, Math.sin(t) * 0.35 + 0.35, Math.sin(t) * 1.0)
      satRef.current.lookAt(0, -1, 0)
    }
  })

  return (
    <group>
      <mesh position={[0, -1.05, 0]}>
        <sphereGeometry args={[1.25, 24, 24]} />
        <meshBasicMaterial color="#38bdf8" wireframe transparent opacity={0.22} />
      </mesh>
      <group ref={satRef}>
        <mesh>
          <cylinderGeometry args={[0.08, 0.08, 0.34, 12]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.85} roughness={0.2} />
        </mesh>
        <mesh position={[0.34, 0, 0]}>
          <boxGeometry args={[0.45, 0.02, 0.22]} />
          <meshStandardMaterial color="#0284c7" metalness={0.7} roughness={0.2} />
        </mesh>
        <mesh position={[-0.34, 0, 0]}>
          <boxGeometry args={[0.45, 0.02, 0.22]} />
          <meshStandardMaterial color="#0284c7" metalness={0.7} roughness={0.2} />
        </mesh>
      </group>
    </group>
  )
}

export interface ThreeDSatelliteOrbitTrackerProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDSatelliteOrbitTracker({
  surface = "obsidian",
  className,
}: ThreeDSatelliteOrbitTrackerProps) {
  return (
    <VelocityWidget
      size="md"
      surface={surface}
      className={cn("p-4 justify-between overflow-hidden", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-medium text-neutral-400">
          <Satellite className="size-3.5 text-sky-400" />
          <span>LEO Telemetry · ISS</span>
        </div>
        <VelocityWidgetBadge className="text-sky-400 border-sky-500/25 bg-sky-500/10 tabular-nums">
          408 km · 7.66 km/s
        </VelocityWidgetBadge>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 0.35, 3.1]} fov={40} ariaLabel="3D Satellite Orbit Tracker">
          <VelocityStudioLights accentColor="#38bdf8" />
          <SatelliteScene />
        </Velocity3DCanvas>
      </div>
    </VelocityWidget>
  )
}
