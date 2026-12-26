"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { Thermometer } from "lucide-react"
import {
  VelocityWidget,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

function PuckScene({ temp }: { temp: number }) {
  const dialRef = React.useRef<THREE.Group>(null)
  const color = temp >= 24 ? "#f59e0b" : temp <= 20 ? "#38bdf8" : "#10b981"

  useFrame((_, delta) => {
    if (!dialRef.current) return
    const angle = ((temp - 22) / 6) * 1.4
    dialRef.current.rotation.z = THREE.MathUtils.lerp(dialRef.current.rotation.z, -angle, delta * 8)
  })

  return (
    <group ref={dialRef}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.92, 0.98, 0.34, 48]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0, 0.18]}>
        <cylinderGeometry args={[0.78, 0.78, 0.04, 48]} />
        <meshStandardMaterial color="#020617" roughness={0.2} />
      </mesh>
      <mesh position={[0, 0, 0.19]}>
        <torusGeometry args={[0.72, 0.04, 16, 48]} />
        <meshBasicMaterial color={color} />
      </mesh>
      <mesh position={[0, 0.56, 0.21]}>
        <boxGeometry args={[0.05, 0.22, 0.04]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
    </group>
  )
}

export interface ThreeDSmartThermostatPuckProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDSmartThermostatPuck({
  surface = "obsidian",
  className,
}: ThreeDSmartThermostatPuckProps) {
  const [temp, setTemp] = React.useState(22)

  return (
    <VelocityWidget
      size="sm"
      surface={surface}
      className={cn("p-3.5 justify-between overflow-hidden", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Thermometer className="size-3.5 text-amber-400" />
          <span className="text-[11px] font-medium text-neutral-400">Nest Puck</span>
        </div>
        <span className="text-sm font-semibold tabular-nums text-neutral-900 dark:text-white">
          {temp}°C
        </span>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 0, 2.75]} fov={40} ariaLabel="3D Smart Thermostat Puck">
          <VelocityStudioLights accentColor={temp >= 24 ? "#f59e0b" : "#38bdf8"} />
          <PuckScene temp={temp} />
        </Velocity3DCanvas>
      </div>

      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setTemp((t) => Math.max(18, t - 1))}
          className="flex-1 rounded-lg bg-black/[0.06] dark:bg-white/10 py-0.5 text-xs font-semibold hover:opacity-80"
        >
          −
        </button>
        <button
          type="button"
          onClick={() => setTemp((t) => Math.min(28, t + 1))}
          className="flex-1 rounded-lg bg-black/[0.06] dark:bg-white/10 py-0.5 text-xs font-semibold hover:opacity-80"
        >
          +
        </button>
      </div>
    </VelocityWidget>
  )
}
