"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { Watch } from "lucide-react"
import {
  VelocityWidget,
  Velocity3DCanvas,
  VelocityStudioLights,
  useLiveClock,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

const BANDS = [
  { name: "Midnight", color: "#1e293b" },
  { name: "Titanium", color: "#94a3b8" },
  { name: "Coral", color: "#f97316" },
]

function WatchChassis({ bandColor }: { bandColor: string }) {
  const ref = React.useRef<THREE.Group>(null)
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = Math.sin(clock.elapsedTime * 0.7) * 0.35
      ref.current.rotation.x = Math.cos(clock.elapsedTime * 0.5) * 0.12
    }
  })

  return (
    <group ref={ref}>
      {/* Band top & bottom */}
      <mesh position={[0, 0.75, -0.05]}>
        <boxGeometry args={[0.62, 0.65, 0.1]} />
        <meshStandardMaterial color={bandColor} roughness={0.55} />
      </mesh>
      <mesh position={[0, -0.75, -0.05]}>
        <boxGeometry args={[0.62, 0.65, 0.1]} />
        <meshStandardMaterial color={bandColor} roughness={0.55} />
      </mesh>
      {/* Titanium chassis */}
      <mesh>
        <boxGeometry args={[0.88, 1.05, 0.22]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.2} />
      </mesh>
      {/* OLED face */}
      <mesh position={[0, 0, 0.115]}>
        <boxGeometry args={[0.74, 0.9, 0.02]} />
        <meshStandardMaterial color="#020617" emissive="#0ea5e9" emissiveIntensity={0.22} roughness={0.1} />
      </mesh>
      {/* Crown */}
      <mesh position={[0.48, 0.18, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.07, 0.07, 0.1, 16]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.2} />
      </mesh>
    </group>
  )
}

export interface ThreeDSmartwatchShowcaseProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDSmartwatchShowcase({
  surface = "obsidian",
  className,
}: ThreeDSmartwatchShowcaseProps) {
  const { formatted24 } = useLiveClock()
  const [bandIdx, setBandIdx] = React.useState(2)
  const band = BANDS[bandIdx]

  return (
    <VelocityWidget
      size="md"
      surface={surface}
      className={cn("p-4 justify-between overflow-hidden", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-medium text-neutral-400">
          <Watch className="size-3.5 text-orange-400" />
          <span>Velocity Watch Ultra</span>
        </div>
        <span className="text-xs font-mono tabular-nums text-neutral-900 dark:text-white">
          {formatted24}
        </span>
      </div>

      <div className="flex items-center gap-3 flex-1 min-h-0">
        <div className="h-full flex-1 min-h-0">
          <Velocity3DCanvas cameraPosition={[0, 0, 2.75]} fov={40} ariaLabel="3D Smartwatch Showcase">
            <VelocityStudioLights accentColor={band.color} />
            <WatchChassis bandColor={band.color} />
          </Velocity3DCanvas>
        </div>
        <div className="flex flex-col gap-1.5 shrink-0">
          {BANDS.map((b, i) => (
            <button
              key={b.name}
              type="button"
              onClick={() => setBandIdx(i)}
              className={cn(
                "flex items-center gap-2 rounded-lg px-2.5 py-1 text-[11px] font-medium transition-colors",
                bandIdx === i
                  ? "bg-white/15 text-neutral-900 dark:text-white"
                  : "text-neutral-400 hover:text-white"
              )}
            >
              <span className="size-2.5 rounded-full" style={{ backgroundColor: b.color }} />
              {b.name}
            </button>
          ))}
        </div>
      </div>
    </VelocityWidget>
  )
}
