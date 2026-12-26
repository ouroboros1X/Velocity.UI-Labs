"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { Gamepad2 } from "lucide-react"
import {
  VelocityWidget,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

function ThumbstickScene({ vec }: { vec: { x: number; y: number } }) {
  const stickRef = React.useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    if (!stickRef.current) return
    stickRef.current.rotation.z = THREE.MathUtils.lerp(stickRef.current.rotation.z, -vec.x * 0.55, delta * 12)
    stickRef.current.rotation.x = THREE.MathUtils.lerp(stickRef.current.rotation.x, vec.y * 0.55, delta * 12)
  })

  return (
    <group rotation={[0.55, 0, 0]}>
      <mesh position={[0, -0.35, 0]}>
        <cylinderGeometry args={[0.92, 1.05, 0.25, 32]} />
        <meshStandardMaterial color="#18181b" metalness={0.6} roughness={0.35} />
      </mesh>
      <group ref={stickRef} position={[0, -0.25, 0]}>
        <mesh position={[0, 0.35, 0]}>
          <cylinderGeometry args={[0.14, 0.18, 0.7, 16]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.85} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.75, 0]}>
          <cylinderGeometry args={[0.56, 0.44, 0.22, 32]} />
          <meshStandardMaterial color="#27272a" roughness={0.45} metalness={0.2} />
        </mesh>
        <mesh position={[0, 0.86, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.42, 0.03, 12, 32]} />
          <meshBasicMaterial color="#10b981" />
        </mesh>
      </group>
    </group>
  )
}

export interface ThreeDJoystickControllerProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDJoystickController({
  surface = "obsidian",
  className,
}: ThreeDJoystickControllerProps) {
  const [vec, setVec] = React.useState({ x: 0, y: 0 })

  return (
    <VelocityWidget
      size="sm"
      surface={surface}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        setVec({
          x: Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1)),
          y: Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1)),
        })
      }}
      onPointerLeave={() => setVec({ x: 0, y: 0 })}
      className={cn("p-3.5 justify-between overflow-hidden", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Gamepad2 className="size-3.5 text-emerald-400" />
          <span className="text-[11px] font-medium text-neutral-400">Stick</span>
        </div>
        <span className="text-[10px] font-mono tabular-nums text-emerald-400">
          X:{vec.x.toFixed(1)} Y:{vec.y.toFixed(1)}
        </span>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 1.0, 2.5]} fov={42} ariaLabel="3D Joystick Controller">
          <VelocityStudioLights accentColor="#10b981" />
          <ThumbstickScene vec={vec} />
        </Velocity3DCanvas>
      </div>
    </VelocityWidget>
  )
}
