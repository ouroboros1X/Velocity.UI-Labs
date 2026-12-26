"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { Package } from "lucide-react"
import {
  VelocityWidget,
  VelocityWidgetBadge,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

function UnboxScene({ opened }: { opened: boolean }) {
  const lidRef = React.useRef<THREE.Mesh>(null)
  const coreRef = React.useRef<THREE.Mesh>(null)

  useFrame((_, delta) => {
    if (lidRef.current) {
      lidRef.current.position.y = THREE.MathUtils.lerp(
        lidRef.current.position.y,
        opened ? 0.85 : 0.42,
        Math.min(1, delta * 9)
      )
      lidRef.current.rotation.z = THREE.MathUtils.lerp(
        lidRef.current.rotation.z,
        opened ? 0.25 : 0,
        delta * 8
      )
    }
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 1.3
      coreRef.current.position.y = THREE.MathUtils.lerp(
        coreRef.current.position.y,
        opened ? 0.22 : -0.1,
        delta * 8
      )
    }
  })

  return (
    <group rotation={[0.42, -0.55, 0]}>
      <mesh position={[0, -0.1, 0]}>
        <boxGeometry args={[1.15, 0.82, 1.15]} />
        <meshStandardMaterial color="#18181b" roughness={0.5} metalness={0.25} />
      </mesh>
      <mesh ref={coreRef} position={[0, -0.1, 0]}>
        <octahedronGeometry args={[0.32, 0]} />
        <meshStandardMaterial color="#34d399" emissive="#10b981" emissiveIntensity={0.85} />
      </mesh>
      <mesh ref={lidRef} position={[0, 0.42, 0]}>
        <boxGeometry args={[1.22, 0.22, 1.22]} />
        <meshStandardMaterial color="#27272a" roughness={0.4} metalness={0.3} />
      </mesh>
    </group>
  )
}

export interface ThreeDProductBoxUnboxProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDProductBoxUnbox({
  surface = "obsidian",
  className,
}: ThreeDProductBoxUnboxProps) {
  const [opened, setOpened] = React.useState(false)

  return (
    <VelocityWidget
      size="sm"
      surface={surface}
      onClick={() => setOpened((o) => !o)}
      className={cn("p-3.5 justify-between overflow-hidden cursor-pointer", className)}
    >
      <div className="flex items-center justify-between gap-1">
        <div className="flex items-center gap-1.5">
          <Package className="size-3.5 text-emerald-400" />
          <span className="text-[11px] font-medium text-neutral-400">Velocity Kit</span>
        </div>
        <VelocityWidgetBadge className="text-emerald-400 border-emerald-500/25 bg-emerald-500/10">
          In Stock
        </VelocityWidgetBadge>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 0.35, 2.75]} fov={40} ariaLabel="3D Product Box Unbox">
          <VelocityStudioLights accentColor="#10b981" />
          <UnboxScene opened={opened} />
        </Velocity3DCanvas>
      </div>

      <div className="text-[10px] text-neutral-400 text-center">
        {opened ? "Tap to seal box" : "Tap to unbox"}
      </div>
    </VelocityWidget>
  )
}
