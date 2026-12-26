"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { Grid3X3 } from "lucide-react"
import {
  VelocityWidget,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

function PinBoardScene({ pointer }: { pointer: { x: number; y: number } }) {
  const pinsRef = React.useRef<(THREE.Mesh | null)[]>([])
  const cols = 8
  const rows = 8

  useFrame(({ clock }, delta) => {
    const t = clock.elapsedTime * 2.2
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const idx = r * cols + c
        const mesh = pinsRef.current[idx]
        if (!mesh) continue
        const px = (c - (cols - 1) / 2) / 3.5
        const pz = (r - (rows - 1) / 2) / 3.5
        const dist = Math.hypot(px - pointer.x, pz - pointer.y)
        const target =
          Math.max(0.25, 1.35 - dist * 0.95) +
          Math.sin(t + px * 2.5 + pz * 2.5) * 0.14
        mesh.scale.y = THREE.MathUtils.lerp(mesh.scale.y, target, Math.min(1, delta * 12))
        mesh.position.y = mesh.scale.y * 0.16 - 0.18
      }
    }
  })

  return (
    <group rotation={[0.68, 0, 0]}>
      {Array.from({ length: cols * rows }).map((_, idx) => {
        const r = Math.floor(idx / cols)
        const c = idx % cols
        return (
          <mesh
            key={idx}
            ref={(el) => {
              pinsRef.current[idx] = el
            }}
            position={[(c - 3.5) * 0.28, 0, (r - 3.5) * 0.2]}
          >
            <cylinderGeometry args={[0.045, 0.045, 0.35, 8]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.18} />
          </mesh>
        )
      })}
    </group>
  )
}

export interface ThreeDMagneticPinBoardProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDMagneticPinBoard({
  surface = "obsidian",
  className,
}: ThreeDMagneticPinBoardProps) {
  const [pointer, setPointer] = React.useState({ x: 0, y: 0 })

  return (
    <VelocityWidget
      size="md"
      surface={surface}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        setPointer({
          x: ((e.clientX - r.left) / r.width) * 2 - 1,
          y: ((e.clientY - r.top) / r.height) * 2 - 1,
        })
      }}
      onPointerLeave={() => setPointer({ x: 0, y: 0 })}
      className={cn("p-4 justify-between overflow-hidden", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-medium text-neutral-400">
          <Grid3X3 className="size-3.5 text-slate-300" />
          <span>64-Pin Relief Matrix</span>
        </div>
        <span className="text-[10px] text-neutral-400">Move cursor across pins</span>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 1.35, 2.3]} fov={40} ariaLabel="3D Magnetic Pin Board">
          <VelocityStudioLights intensity={1.3} accentColor="#38bdf8" />
          <PinBoardScene pointer={pointer} />
        </Velocity3DCanvas>
      </div>
    </VelocityWidget>
  )
}
