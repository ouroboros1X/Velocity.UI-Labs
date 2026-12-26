"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { Disc3, Play, Pause } from "lucide-react"
import {
  VelocityWidget,
  VelocityWidgetAction,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

function TurntableScene({ playing }: { playing: boolean }) {
  const discRef = React.useRef<THREE.Group>(null)
  const armRef = React.useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    if (discRef.current && playing) {
      discRef.current.rotation.z -= delta * 2.2
    }
    if (armRef.current) {
      const targetArm = playing ? 0.36 : 0.05
      armRef.current.rotation.z = THREE.MathUtils.lerp(
        armRef.current.rotation.z,
        targetArm,
        Math.min(1, delta * 7)
      )
    }
  })

  return (
    <group rotation={[0.55, 0, 0]} position={[-0.1, 0, 0]}>
      <group ref={discRef}>
        <mesh>
          <cylinderGeometry args={[1.05, 1.05, 0.05, 48]} />
          <meshStandardMaterial color="#09090b" roughness={0.18} metalness={0.5} />
        </mesh>
        <mesh position={[0, 0.03, 0]}>
          <cylinderGeometry args={[0.35, 0.35, 0.02, 32]} />
          <meshStandardMaterial color="#10b981" roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.04, 0]}>
          <torusGeometry args={[0.72, 0.008, 8, 48]} />
          <meshBasicMaterial color="#334155" />
        </mesh>
      </group>
      {/* Tonearm */}
      <group ref={armRef} position={[1.08, 0.14, -0.55]}>
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.09, 0.1, 0.12, 16]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.2} />
        </mesh>
        <mesh position={[-0.36, 0.05, 0.42]} rotation={[0.72, 0, -0.3]}>
          <cylinderGeometry args={[0.022, 0.022, 1.05, 10]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.15} />
        </mesh>
      </group>
    </group>
  )
}

export interface ThreeDVinylRecordPlayerProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDVinylRecordPlayer({
  surface = "obsidian",
  className,
}: ThreeDVinylRecordPlayerProps) {
  const [playing, setPlaying] = React.useState(true)

  return (
    <VelocityWidget
      size="md"
      surface={surface}
      className={cn("p-4 justify-between overflow-hidden", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-medium text-neutral-400">
          <Disc3 className={cn("size-3.5 text-emerald-400", playing && "animate-spin")} />
          <span>Midnight Lo-Fi · 33 RPM</span>
        </div>
        <VelocityWidgetAction
          aria-label={playing ? "Pause vinyl" : "Play vinyl"}
          className="size-6"
          onClick={() => setPlaying((p) => !p)}
        >
          {playing ? <Pause className="size-3" /> : <Play className="size-3" />}
        </VelocityWidgetAction>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 1.35, 2.55]} fov={40} ariaLabel="3D Vinyl Record Player">
          <VelocityStudioLights accentColor="#10b981" />
          <TurntableScene playing={playing} />
        </Velocity3DCanvas>
      </div>
    </VelocityWidget>
  )
}
