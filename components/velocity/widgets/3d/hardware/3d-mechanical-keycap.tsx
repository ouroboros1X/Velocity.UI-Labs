"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { Keyboard } from "lucide-react"
import {
  VelocityWidget,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

function KeycapScene({ pressed, rgbColor }: { pressed: boolean; rgbColor: string }) {
  const capRef = React.useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    if (!capRef.current) return
    const targetY = pressed ? -0.18 : 0.08
    capRef.current.position.y = THREE.MathUtils.lerp(
      capRef.current.position.y,
      targetY,
      Math.min(1, delta * 20)
    )
  })

  return (
    <group rotation={[0.45, -0.35, 0]}>
      {/* Base switch housing */}
      <mesh position={[0, -0.32, 0]}>
        <boxGeometry args={[1.45, 0.28, 1.45]} />
        <meshStandardMaterial color="#09090b" roughness={0.5} metalness={0.4} />
      </mesh>
      {/* RGB underglow ring */}
      <mesh position={[0, -0.17, 0]}>
        <boxGeometry args={[1.3, 0.06, 1.3]} />
        <meshBasicMaterial color={rgbColor} />
      </mesh>
      {/* Tactile keycap */}
      <group ref={capRef} position={[0, 0.08, 0]}>
        <mesh>
          <cylinderGeometry args={[0.56, 0.78, 0.56, 4]} />
          <meshStandardMaterial color="#18181b" roughness={0.35} metalness={0.25} />
        </mesh>
        <mesh position={[0, 0.29, 0]} rotation={[-Math.PI / 2, 0, Math.PI / 4]}>
          <planeGeometry args={[0.62, 0.62]} />
          <meshBasicMaterial color={rgbColor} transparent opacity={0.18} />
        </mesh>
      </group>
    </group>
  )
}

export interface ThreeDMechanicalKeycapProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDMechanicalKeycap({
  surface = "obsidian",
  className,
}: ThreeDMechanicalKeycapProps) {
  const [pressed, setPressed] = React.useState(false)
  const [presses, setPresses] = React.useState(42)

  const trigger = () => {
    setPressed(true)
    setPresses((c) => c + 1)
    window.setTimeout(() => setPressed(false), 140)
  }

  return (
    <VelocityWidget
      size="sm"
      surface={surface}
      onClick={trigger}
      className={cn("p-3.5 justify-between overflow-hidden cursor-pointer", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Keyboard className="size-3.5 text-emerald-400" />
          <span className="text-[11px] font-medium text-neutral-400">⌘K Switch</span>
        </div>
        <span className="text-[10px] font-mono tabular-nums text-emerald-400">
          {presses} hits
        </span>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 0.25, 2.75]} fov={40} ariaLabel="3D Mechanical Keycap">
          <VelocityStudioLights accentColor="#10b981" />
          <KeycapScene pressed={pressed} rgbColor={pressed ? "#38bdf8" : "#10b981"} />
        </Velocity3DCanvas>
      </div>

      <div className="text-[10px] text-neutral-400 text-center">Click cap to actuate</div>
    </VelocityWidget>
  )
}
