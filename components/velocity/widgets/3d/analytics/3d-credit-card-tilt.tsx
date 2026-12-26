"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { CreditCard } from "lucide-react"
import {
  VelocityWidget,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

function CardMesh({ tilt, back }: { tilt: { x: number; y: number }; back: boolean }) {
  const ref = React.useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    if (!ref.current) return
    const goalY = (back ? Math.PI : 0) + tilt.x * 0.35
    const goalX = -tilt.y * 0.25
    ref.current.rotation.y = THREE.MathUtils.lerp(ref.current.rotation.y, goalY, delta * 8)
    ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, goalX, delta * 8)
  })

  return (
    <group ref={ref}>
      <mesh>
        <boxGeometry args={[2.5, 1.56, 0.06]} />
        <meshStandardMaterial color="#111827" metalness={0.85} roughness={0.22} />
      </mesh>
      {/* Chip */}
      <mesh position={[-0.78, 0.14, 0.036]}>
        <boxGeometry args={[0.36, 0.26, 0.02]} />
        <meshStandardMaterial color="#f59e0b" metalness={0.95} roughness={0.18} />
      </mesh>
      {/* Holographic strip front */}
      <mesh position={[0.45, -0.45, 0.035]}>
        <boxGeometry args={[1.1, 0.14, 0.01]} />
        <meshStandardMaterial color="#38bdf8" emissive="#6366f1" emissiveIntensity={0.45} metalness={0.9} roughness={0.15} />
      </mesh>
      {/* Magnetic stripe back */}
      <mesh position={[0, 0.42, -0.035]}>
        <boxGeometry args={[2.46, 0.28, 0.01]} />
        <meshStandardMaterial color="#020617" roughness={0.5} />
      </mesh>
      <mesh position={[0, -0.02, -0.035]}>
        <boxGeometry args={[2.1, 0.2, 0.01]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.6} />
      </mesh>
    </group>
  )
}

export interface ThreeDCreditCardTiltProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDCreditCardTilt({
  surface = "obsidian",
  className,
}: ThreeDCreditCardTiltProps) {
  const [tilt, setTilt] = React.useState({ x: 0, y: 0 })
  const [back, setBack] = React.useState(false)

  return (
    <VelocityWidget
      size="md"
      surface={surface}
      onClick={() => setBack((b) => !b)}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        setTilt({
          x: ((e.clientX - r.left) / r.width) * 2 - 1,
          y: ((e.clientY - r.top) / r.height) * 2 - 1,
        })
      }}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
      className={cn("p-4 justify-between overflow-hidden cursor-pointer", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-medium text-neutral-400">
          <CreditCard className="size-3.5 text-sky-400" />
          <span>Velocity Pro Metal</span>
        </div>
        <span className="text-[10px] font-mono text-neutral-400">
          {back ? "CVV 842 · Tap to flip" : "•••• 4092 · Tap to flip"}
        </span>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 0, 2.9]} fov={40} ariaLabel="3D Credit Card Tilt">
          <VelocityStudioLights accentColor="#6366f1" />
          <CardMesh tilt={tilt} back={back} />
        </Velocity3DCanvas>
      </div>

      <div className="flex items-center justify-between text-[11px] tabular-nums">
        <span className="font-semibold text-neutral-900 dark:text-white">$18,450.00</span>
        <span className="text-sky-400">Obsidian Foil Edition</span>
      </div>
    </VelocityWidget>
  )
}
