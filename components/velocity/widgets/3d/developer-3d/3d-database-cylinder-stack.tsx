"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { Database } from "lucide-react"
import {
  VelocityWidget,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

function DbStackScene() {
  const grp = React.useRef<THREE.Group>(null)
  const ringRef = React.useRef<THREE.Mesh>(null)

  useFrame(({ clock }, delta) => {
    if (grp.current) grp.current.rotation.y += delta * 0.4
    if (ringRef.current) {
      ringRef.current.position.y = Math.sin(clock.elapsedTime * 2.2) * 0.52
    }
  })

  return (
    <group ref={grp} rotation={[0.35, 0, 0]}>
      {[-0.48, 0, 0.48].map((y, idx) => (
        <mesh key={idx} position={[0, y, 0]}>
          <cylinderGeometry args={[0.78, 0.78, 0.28, 36]} />
          <meshStandardMaterial color="#0f172a" metalness={0.7} roughness={0.25} />
        </mesh>
      ))}
      <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.84, 0.025, 12, 48]} />
        <meshBasicMaterial color="#38bdf8" />
      </mesh>
    </group>
  )
}

export interface ThreeDDatabaseCylinderStackProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDDatabaseCylinderStack({
  surface = "obsidian",
  className,
}: ThreeDDatabaseCylinderStackProps) {
  return (
    <VelocityWidget
      size="sm"
      surface={surface}
      className={cn("p-3.5 justify-between overflow-hidden", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Database className="size-3.5 text-sky-400" />
          <span className="text-[11px] font-medium text-neutral-400">PG Primary</span>
        </div>
        <span className="text-[10px] font-mono tabular-nums text-sky-400">12.4k IOPS</span>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 0.25, 2.75]} fov={40} ariaLabel="3D Database Cylinder Stack">
          <VelocityStudioLights accentColor="#38bdf8" />
          <DbStackScene />
        </Velocity3DCanvas>
      </div>

      <div className="flex items-center justify-between text-[10px] tabular-nums text-neutral-400">
        <span>418 / 500 GB</span>
        <span className="text-emerald-400">Healthy</span>
      </div>
    </VelocityWidget>
  )
}
