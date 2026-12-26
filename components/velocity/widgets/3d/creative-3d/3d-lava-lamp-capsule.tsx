"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { Flame } from "lucide-react"
import {
  VelocityWidget,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

const THEMES = [
  { name: "Ember", color: "#f97316", emissive: "#ea580c" },
  { name: "Cyber", color: "#38bdf8", emissive: "#0284c7" },
  { name: "Aurora", color: "#10b981", emissive: "#059669" },
]

function LavaScene({ color, emissive }: { color: string; emissive: string }) {
  const b1 = React.useRef<THREE.Mesh>(null)
  const b2 = React.useRef<THREE.Mesh>(null)
  const b3 = React.useRef<THREE.Mesh>(null)

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (b1.current) {
      b1.current.position.y = Math.sin(t * 0.9) * 0.52
      b1.current.scale.setScalar(1 + Math.sin(t * 1.4) * 0.12)
    }
    if (b2.current) {
      b2.current.position.y = Math.cos(t * 0.75 + 1) * 0.48
      b2.current.position.x = Math.sin(t * 0.6) * 0.12
    }
    if (b3.current) {
      b3.current.position.y = Math.sin(t * 1.15 + 2.5) * 0.45
      b3.current.position.x = Math.cos(t * 0.5) * 0.1
    }
  })

  return (
    <group>
      <mesh>
        <cylinderGeometry args={[0.48, 0.58, 1.75, 28, 1, true]} />
        <meshStandardMaterial color="#cbd5e1" transparent opacity={0.18} roughness={0.1} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, -0.92, 0]}>
        <cylinderGeometry args={[0.58, 0.48, 0.2, 24]} />
        <meshStandardMaterial color="#18181b" metalness={0.85} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.92, 0]}>
        <cylinderGeometry args={[0.4, 0.48, 0.16, 24]} />
        <meshStandardMaterial color="#18181b" metalness={0.85} roughness={0.2} />
      </mesh>
      <mesh ref={b1}>
        <sphereGeometry args={[0.25, 20, 20]} />
        <meshStandardMaterial color={color} emissive={emissive} emissiveIntensity={0.85} />
      </mesh>
      <mesh ref={b2}>
        <sphereGeometry args={[0.2, 18, 18]} />
        <meshStandardMaterial color={color} emissive={emissive} emissiveIntensity={0.85} />
      </mesh>
      <mesh ref={b3}>
        <sphereGeometry args={[0.16, 18, 18]} />
        <meshStandardMaterial color={color} emissive={emissive} emissiveIntensity={0.85} />
      </mesh>
    </group>
  )
}

export interface ThreeDLavaLampCapsuleProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDLavaLampCapsule({
  surface = "obsidian",
  className,
}: ThreeDLavaLampCapsuleProps) {
  const [idx, setIdx] = React.useState(0)
  const theme = THEMES[idx]

  return (
    <VelocityWidget
      size="sm"
      surface={surface}
      className={cn("p-3.5 justify-between overflow-hidden", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Flame className="size-3.5 text-orange-400" />
          <span className="text-[11px] font-medium text-neutral-400">Lava Cell</span>
        </div>
        <div className="flex gap-1">
          {THEMES.map((t, i) => (
            <button
              key={t.name}
              type="button"
              onClick={() => setIdx(i)}
              className={cn(
                "rounded px-1.5 py-0.5 text-[9px] font-medium transition-colors",
                i === idx ? "bg-white/15 text-neutral-900 dark:text-white" : "text-neutral-400"
              )}
            >
              {t.name}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 0, 2.75]} fov={40} ariaLabel="3D Lava Lamp Capsule">
          <VelocityStudioLights accentColor={theme.color} />
          <LavaScene color={theme.color} emissive={theme.emissive} />
        </Velocity3DCanvas>
      </div>
    </VelocityWidget>
  )
}
