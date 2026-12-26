"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { Sparkles } from "lucide-react"
import {
  VelocityWidget,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

const PROMPTS = ["Build Pricing", "Audit Tokens", "Generate 3D"]

function HologramScene({ selected }: { selected: number }) {
  const emblemRef = React.useRef<THREE.Mesh>(null)
  const ringRef = React.useRef<THREE.Mesh>(null)
  const color = selected === 0 ? "#10b981" : selected === 1 ? "#38bdf8" : "#a855f7"

  useFrame(({ clock }, delta) => {
    if (emblemRef.current) {
      emblemRef.current.rotation.y += delta * 1.1
      emblemRef.current.position.y = Math.sin(clock.elapsedTime * 2) * 0.08
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.7
    }
  })

  return (
    <group>
      <mesh ref={emblemRef}>
        <octahedronGeometry args={[0.62, 0]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.6}
          wireframe
        />
      </mesh>
      <mesh ref={ringRef} rotation={[Math.PI / 2.2, 0, 0]}>
        <torusGeometry args={[0.92, 0.025, 12, 48]} />
        <meshBasicMaterial color={color} transparent opacity={0.7} />
      </mesh>
    </group>
  )
}

export interface ThreeDHologramAssistantBadgeProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDHologramAssistantBadge({
  surface = "obsidian",
  className,
}: ThreeDHologramAssistantBadgeProps) {
  const [selected, setSelected] = React.useState(0)

  return (
    <VelocityWidget
      size="md"
      surface={surface}
      className={cn("p-4 justify-between overflow-hidden", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-medium text-neutral-400">
          <Sparkles className="size-3.5 text-cyan-400" />
          <span>Velocity Copilot Holo</span>
        </div>
        <span className="text-[10px] font-mono text-emerald-400">Ready</span>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 0.1, 2.75]} fov={40} ariaLabel="3D Hologram Assistant Badge">
          <VelocityStudioLights accentColor="#22d3ee" />
          <HologramScene selected={selected} />
        </Velocity3DCanvas>
      </div>

      <div className="flex items-center gap-1.5 flex-wrap">
        {PROMPTS.map((p, idx) => (
          <button
            key={p}
            type="button"
            onClick={() => setSelected(idx)}
            className={cn(
              "rounded-full px-2.5 py-0.5 text-[10px] font-medium transition-colors",
              selected === idx
                ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                : "bg-black/[0.05] dark:bg-white/[0.06] text-neutral-400 hover:text-white"
            )}
          >
            {p}
          </button>
        ))}
      </div>
    </VelocityWidget>
  )
}
