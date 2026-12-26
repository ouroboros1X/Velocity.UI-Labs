"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { OrbitControls } from "@react-three/drei"
import { Footprints } from "lucide-react"
import {
  VelocityWidget,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

const COLORS = [
  { name: "Obsidian", primary: "#18181b", accent: "#38bdf8", price: "$188" },
  { name: "Crimson", primary: "#be123c", accent: "#fda4af", price: "$195" },
  { name: "Volt", primary: "#10b981", accent: "#bef264", price: "$205" },
  { name: "Chalk", primary: "#e2e8f0", accent: "#0f172a", price: "$180" },
]

function SneakerModel({ primary, accent }: { primary: string; accent: string }) {
  const ref = React.useRef<THREE.Group>(null)
  useFrame(({ clock }, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.35
      ref.current.position.y = Math.sin(clock.elapsedTime * 1.4) * 0.05
    }
  })

  return (
    <group>
      <group ref={ref} position={[0, 0.1, 0]} rotation={[0.15, -0.45, 0]}>
        {/* Sculpted midsole */}
        <mesh position={[0, -0.25, 0]}>
          <boxGeometry args={[1.95, 0.28, 0.78]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.3} />
        </mesh>
        {/* Heel collar & quarter */}
        <mesh position={[-0.35, 0.12, 0]}>
          <boxGeometry args={[1.05, 0.56, 0.72]} />
          <meshStandardMaterial color={primary} roughness={0.4} metalness={0.15} />
        </mesh>
        {/* Toe vamp */}
        <mesh position={[0.48, -0.02, 0]}>
          <boxGeometry args={[0.92, 0.32, 0.7]} />
          <meshStandardMaterial color={primary} roughness={0.4} metalness={0.15} />
        </mesh>
        {/* Speed swoosh stripe */}
        <mesh position={[0.05, 0.08, 0.37]} rotation={[0, 0, 0.22]}>
          <boxGeometry args={[1.1, 0.12, 0.04]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.3} />
        </mesh>
      </group>
      {/* Turntable pedestal */}
      <mesh position={[0, -0.65, 0]}>
        <cylinderGeometry args={[1.25, 1.35, 0.12, 48]} />
        <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.25} />
      </mesh>
    </group>
  )
}

export interface ThreeDSneakerTurntableProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDSneakerTurntable({
  surface = "obsidian",
  className,
}: ThreeDSneakerTurntableProps) {
  const [idx, setIdx] = React.useState(2)
  const cw = COLORS[idx]

  return (
    <VelocityWidget
      size="lg"
      surface={surface}
      className={cn("p-4 justify-between overflow-hidden", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-medium text-neutral-400">
          <Footprints className="size-3.5 text-emerald-400" />
          <span>Velocity Runner V2 · UK 9</span>
        </div>
        <span className="text-sm font-semibold tabular-nums text-neutral-900 dark:text-white">
          {cw.price}
        </span>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 0.55, 3.1]} fov={40} ariaLabel="3D Sneaker Turntable">
          <VelocityStudioLights accentColor={cw.accent} />
          <SneakerModel primary={cw.primary} accent={cw.accent} />
          <OrbitControls enableZoom={false} enablePan={false} />
        </Velocity3DCanvas>
      </div>

      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          {COLORS.map((c, i) => (
            <button
              key={c.name}
              type="button"
              onClick={() => setIdx(i)}
              className={cn(
                "flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-medium border transition-colors",
                i === idx
                  ? "border-emerald-500/40 bg-emerald-500/15 text-neutral-900 dark:text-white"
                  : "border-black/[0.08] dark:border-white/10 text-neutral-400"
              )}
            >
              <span
                className="size-2 rounded-full"
                style={{ backgroundColor: c.primary }}
              />
              {c.name}
            </button>
          ))}
        </div>
      </div>
    </VelocityWidget>
  )
}
