"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { Sun } from "lucide-react"
import {
  VelocityWidget,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

function SolarRoofScene({ sunAngle }: { sunAngle: number }) {
  const ref = React.useRef<THREE.Group>(null)
  const rad = ((sunAngle - 50) / 50) * 0.7

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y = THREE.MathUtils.lerp(ref.current.rotation.y, rad, delta * 6)
    }
  })

  return (
    <group ref={ref} rotation={[0.45, 0, 0]}>
      <directionalLight position={[rad * 6, 4, 3]} intensity={1.8} color="#fde047" />
      <mesh position={[0, -0.1, 0]} rotation={[-0.35, 0, 0]}>
        <boxGeometry args={[2.1, 0.08, 1.35]} />
        <meshStandardMaterial color="#0f172a" metalness={0.85} roughness={0.18} />
      </mesh>
      {[-0.68, 0, 0.68].map((x) => (
        <mesh key={x} position={[x, -0.05, 0]} rotation={[-0.35, 0, 0]}>
          <boxGeometry args={[0.58, 0.03, 1.18]} />
          <meshStandardMaterial color="#0284c7" metalness={0.85} roughness={0.14} />
        </mesh>
      ))}
    </group>
  )
}

export interface ThreeDSolarRoofPanelProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDSolarRoofPanel({
  surface = "obsidian",
  className,
}: ThreeDSolarRoofPanelProps) {
  const [sunAngle, setSunAngle] = React.useState(68)
  const kw = (1.8 + Math.sin((sunAngle / 100) * Math.PI) * 3.1).toFixed(1)

  return (
    <VelocityWidget
      size="md"
      surface={surface}
      className={cn("p-4 justify-between overflow-hidden", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-medium text-neutral-400">
          <Sun className="size-3.5 text-amber-400" />
          <span>PV Array Output</span>
        </div>
        <span className="text-sm font-semibold tabular-nums text-emerald-400">{kw} kW</span>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 0.85, 2.75]} fov={40} ariaLabel="3D Solar Roof Panel">
          <VelocityStudioLights intensity={0.7} accentColor="#fbbf24" />
          <SolarRoofScene sunAngle={sunAngle} />
        </Velocity3DCanvas>
      </div>

      <div className="flex items-center justify-between gap-3 text-[10px] text-neutral-400">
        <span>Sun Azimuth</span>
        <input
          type="range"
          min={10}
          max={90}
          value={sunAngle}
          onChange={(e) => setSunAngle(Number(e.target.value))}
          aria-label="Sunlight angle"
          className="flex-1 accent-amber-400 cursor-pointer"
        />
        <span className="tabular-nums font-mono">{sunAngle}%</span>
      </div>
    </VelocityWidget>
  )
}
