"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { BatteryCharging } from "lucide-react"
import {
  VelocityWidget,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

function CapsuleScene({ level, tiltX }: { level: number; tiltX: number }) {
  const capRef = React.useRef<THREE.Group>(null)
  const liqRef = React.useRef<THREE.Mesh>(null)
  const fillH = Math.max(0.15, (level / 100) * 1.45)

  useFrame(({ clock }, delta) => {
    if (capRef.current) {
      capRef.current.rotation.z = THREE.MathUtils.lerp(capRef.current.rotation.z, -tiltX * 0.22, delta * 7)
      capRef.current.rotation.y += delta * 0.45
    }
    if (liqRef.current) {
      liqRef.current.rotation.z = THREE.MathUtils.lerp(
        liqRef.current.rotation.z,
        tiltX * 0.2 + Math.sin(clock.elapsedTime * 2.4) * 0.04,
        delta * 6
      )
    }
  })

  return (
    <group ref={capRef}>
      <mesh>
        <cylinderGeometry args={[0.56, 0.56, 1.6, 28, 1, true]} />
        <meshStandardMaterial color="#cbd5e1" transparent opacity={0.22} roughness={0.12} metalness={0.3} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.82, 0]}>
        <cylinderGeometry args={[0.58, 0.58, 0.08, 28]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.85} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.9, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.1, 18]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.15} />
      </mesh>
      <mesh position={[0, -0.82, 0]}>
        <cylinderGeometry args={[0.58, 0.58, 0.08, 28]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.85} roughness={0.2} />
      </mesh>
      <mesh ref={liqRef} position={[0, -0.75 + fillH * 0.5, 0]}>
        <cylinderGeometry args={[0.48, 0.48, fillH, 24]} />
        <meshStandardMaterial color="#10b981" emissive="#059669" emissiveIntensity={0.6} roughness={0.2} />
      </mesh>
    </group>
  )
}

export interface ThreeDBatteryCapsuleProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDBatteryCapsule({
  surface = "obsidian",
  className,
}: ThreeDBatteryCapsuleProps) {
  const [level, setLevel] = React.useState(86)
  const [tiltX, setTiltX] = React.useState(0)

  return (
    <VelocityWidget
      size="sm"
      surface={surface}
      onClick={() => setLevel((l) => (l >= 96 ? 25 : Math.min(100, l + 15)))}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        setTiltX(((e.clientX - r.left) / r.width) * 2 - 1)
      }}
      onPointerLeave={() => setTiltX(0)}
      className={cn("p-3.5 justify-between overflow-hidden cursor-pointer", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <BatteryCharging className="size-3.5 text-emerald-400" />
          <span className="text-[11px] font-medium text-neutral-400">Cell Core</span>
        </div>
        <span className="text-xs font-semibold tabular-nums text-emerald-400">
          {level}%
        </span>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 0, 2.75]} fov={40} ariaLabel="3D Battery Capsule">
          <VelocityStudioLights accentColor="#10b981" />
          <CapsuleScene level={level} tiltX={tiltX} />
        </Velocity3DCanvas>
      </div>

      <div className="text-[10px] text-neutral-400 text-center">Click to boost charge</div>
    </VelocityWidget>
  )
}
