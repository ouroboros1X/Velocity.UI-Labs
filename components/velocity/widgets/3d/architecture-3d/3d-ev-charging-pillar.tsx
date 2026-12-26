"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { Zap } from "lucide-react"
import {
  VelocityWidget,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

function PillarScene() {
  const ring1 = React.useRef<THREE.Mesh>(null)
  const ring2 = React.useRef<THREE.Mesh>(null)

  useFrame(({ clock }) => {
    const t = clock.elapsedTime * 1.4
    if (ring1.current) {
      const p1 = t % 1
      ring1.current.position.y = -0.6 + p1 * 1.2
      ring1.current.scale.setScalar(1 + p1 * 0.25)
    }
    if (ring2.current) {
      const p2 = (t + 0.5) % 1
      ring2.current.position.y = -0.6 + p2 * 1.2
      ring2.current.scale.setScalar(1 + p2 * 0.25)
    }
  })

  return (
    <group rotation={[0.3, -0.5, 0]}>
      <mesh position={[0, -0.75, 0]}>
        <boxGeometry args={[1.05, 0.14, 0.85]} />
        <meshStandardMaterial color="#18181b" metalness={0.7} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.48, 1.45, 0.28]} />
        <meshStandardMaterial color="#0f172a" metalness={0.75} roughness={0.22} />
      </mesh>
      <mesh position={[0, 0.35, 0.15]}>
        <boxGeometry args={[0.32, 0.4, 0.02]} />
        <meshStandardMaterial color="#10b981" emissive="#059669" emissiveIntensity={0.65} />
      </mesh>
      <mesh ref={ring1} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.44, 0.022, 10, 32]} />
        <meshBasicMaterial color="#34d399" transparent opacity={0.8} />
      </mesh>
      <mesh ref={ring2} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.44, 0.022, 10, 32]} />
        <meshBasicMaterial color="#34d399" transparent opacity={0.55} />
      </mesh>
    </group>
  )
}

export interface ThreeDEvChargingPillarProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDEvChargingPillar({
  surface = "obsidian",
  className,
}: ThreeDEvChargingPillarProps) {
  const [pct, setPct] = React.useState(84)

  return (
    <VelocityWidget
      size="sm"
      surface={surface}
      onClick={() => setPct((p) => (p >= 98 ? 40 : Math.min(100, p + 6)))}
      className={cn("p-3.5 justify-between overflow-hidden cursor-pointer", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Zap className="size-3.5 text-emerald-400" />
          <span className="text-[11px] font-medium text-neutral-400">Supercharge</span>
        </div>
        <span className="text-xs font-semibold tabular-nums text-emerald-400">{pct}%</span>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 0.25, 2.75]} fov={40} ariaLabel="3D EV Charging Pillar">
          <VelocityStudioLights accentColor="#10b981" />
          <PillarScene />
        </Velocity3DCanvas>
      </div>

      <div className="text-[10px] text-neutral-400 text-center">250 kW DC · Tap boost</div>
    </VelocityWidget>
  )
}
