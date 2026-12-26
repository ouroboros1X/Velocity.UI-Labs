"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { Atom } from "lucide-react"
import {
  VelocityWidget,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

const ELEMENTS = [
  { sym: "C", name: "Carbon · 6", color: "#38bdf8" },
  { sym: "O", name: "Oxygen · 8", color: "#10b981" },
  { sym: "Si", name: "Silicon · 14", color: "#a855f7" },
  { sym: "Au", name: "Gold · 79", color: "#f59e0b" },
]

function AtomScene({ color }: { color: string }) {
  const e1 = React.useRef<THREE.Mesh>(null)
  const e2 = React.useRef<THREE.Mesh>(null)
  const e3 = React.useRef<THREE.Mesh>(null)

  useFrame(({ clock }) => {
    const t = clock.elapsedTime * 2.1
    if (e1.current) e1.current.position.set(Math.cos(t) * 1.0, Math.sin(t) * 1.0, 0)
    if (e2.current) e2.current.position.set(Math.cos(t * 1.2 + 2) * 1.0, 0, Math.sin(t * 1.2 + 2) * 1.0)
    if (e3.current) e3.current.position.set(0, Math.cos(t * 0.9 + 4) * 1.0, Math.sin(t * 0.9 + 4) * 1.0)
  })

  return (
    <group rotation={[0.45, 0.35, 0]}>
      <mesh>
        <sphereGeometry args={[0.24, 20, 20]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.85} />
      </mesh>
      {[
        [0, 0, 0],
        [Math.PI / 2, 0, 0],
        [0, Math.PI / 2, 0],
      ].map((rot, idx) => (
        <mesh key={idx} rotation={rot as [number, number, number]}>
          <torusGeometry args={[1.0, 0.015, 8, 48]} />
          <meshBasicMaterial color={color} transparent opacity={0.45} />
        </mesh>
      ))}
      <mesh ref={e1}>
        <sphereGeometry args={[0.06, 12, 12]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      <mesh ref={e2}>
        <sphereGeometry args={[0.06, 12, 12]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      <mesh ref={e3}>
        <sphereGeometry args={[0.06, 12, 12]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
    </group>
  )
}

export interface ThreeDAtomOrbitalModelProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDAtomOrbitalModel({
  surface = "obsidian",
  className,
}: ThreeDAtomOrbitalModelProps) {
  const [idx, setIdx] = React.useState(0)
  const el = ELEMENTS[idx]

  return (
    <VelocityWidget
      size="sm"
      surface={surface}
      className={cn("p-3.5 justify-between overflow-hidden", className)}
    >
      <div className="flex items-center justify-between gap-1">
        <div className="flex items-center gap-1.5">
          <Atom className="size-3.5 text-sky-400" />
          <span className="text-[11px] font-medium text-neutral-400 truncate">
            {el.name}
          </span>
        </div>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 0, 2.7]} fov={42} ariaLabel="3D Atom Orbital Model">
          <VelocityStudioLights accentColor={el.color} />
          <AtomScene color={el.color} />
        </Velocity3DCanvas>
      </div>

      <div className="grid grid-cols-4 gap-1">
        {ELEMENTS.map((item, i) => (
          <button
            key={item.sym}
            type="button"
            onClick={() => setIdx(i)}
            className={cn(
              "rounded-md py-0.5 text-[10px] font-semibold transition-colors",
              i === idx ? "bg-white/15 text-neutral-900 dark:text-white" : "text-neutral-400"
            )}
          >
            {item.sym}
          </button>
        ))}
      </div>
    </VelocityWidget>
  )
}
