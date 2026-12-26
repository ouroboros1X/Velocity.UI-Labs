"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { Dices } from "lucide-react"
import {
  VelocityWidget,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

const FACE_ROTS: Record<number, [number, number, number]> = {
  1: [0, 0, 0],
  2: [0, Math.PI / 2, 0],
  3: [Math.PI / 2, 0, 0],
  4: [-Math.PI / 2, 0, 0],
  5: [0, -Math.PI / 2, 0],
  6: [Math.PI, 0, 0],
}

function DieMesh({ face, spinBoost }: { face: number; spinBoost: number }) {
  const ref = React.useRef<THREE.Group>(null)
  const target = FACE_ROTS[face]

  useFrame((_, delta) => {
    if (!ref.current) return
    const speed = Math.min(1, delta * 7)
    ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, target[0] + spinBoost * Math.PI * 2, speed)
    ref.current.rotation.y = THREE.MathUtils.lerp(ref.current.rotation.y, target[1] + spinBoost * Math.PI * 2, speed)
  })

  return (
    <group ref={ref}>
      <mesh>
        <boxGeometry args={[1.22, 1.22, 1.22]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.22} metalness={0.12} />
      </mesh>
      {/* Front (1) */}
      <mesh position={[0, 0, 0.62]}>
        <sphereGeometry args={[0.1, 12, 12]} />
        <meshStandardMaterial color="#ef4444" />
      </mesh>
      {/* Back (6) */}
      {[[-0.28, 0.28], [0.28, 0.28], [-0.28, 0], [0.28, 0], [-0.28, -0.28], [0.28, -0.28]].map(([x, y], i) => (
        <mesh key={i} position={[x, y, -0.62]}>
          <sphereGeometry args={[0.075, 10, 10]} />
          <meshStandardMaterial color="#0f172a" />
        </mesh>
      ))}
    </group>
  )
}

export interface ThreeDPhysicsDiceRollerProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDPhysicsDiceRoller({
  surface = "obsidian",
  className,
}: ThreeDPhysicsDiceRollerProps) {
  const [face, setFace] = React.useState(1)
  const [rolls, setRolls] = React.useState(0)

  const roll = () => {
    setRolls((r) => r + 1)
    setFace(Math.floor(Math.random() * 6) + 1)
  }

  return (
    <VelocityWidget
      size="sm"
      surface={surface}
      onClick={roll}
      className={cn("p-3.5 justify-between overflow-hidden cursor-pointer", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Dices className="size-3.5 text-rose-400" />
          <span className="text-[11px] font-medium text-neutral-400">3D Die</span>
        </div>
        <span className="text-xs font-semibold tabular-nums text-neutral-900 dark:text-white">
          Rolled {face}
        </span>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 0.2, 2.75]} fov={40} ariaLabel="3D Physics Dice Roller">
          <VelocityStudioLights accentColor="#f43f5e" />
          <DieMesh face={face} spinBoost={rolls} />
        </Velocity3DCanvas>
      </div>

      <div className="text-[10px] text-neutral-400 text-center">Click anywhere to roll</div>
    </VelocityWidget>
  )
}
