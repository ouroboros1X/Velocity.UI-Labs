"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { Wind } from "lucide-react"
import {
  VelocityWidget,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

const SPEEDS = [
  { label: "Light", rps: 1.1, mw: "1.4 MW" },
  { label: "Breeze", rps: 2.6, mw: "3.2 MW" },
  { label: "Gale", rps: 5.2, mw: "5.8 MW" },
]

function TurbineScene({ rps }: { rps: number }) {
  const rotorRef = React.useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    if (rotorRef.current) rotorRef.current.rotation.z -= delta * rps
  })

  return (
    <group position={[0, -0.35, 0]}>
      {/* Tower */}
      <mesh position={[0, 0.05, 0]}>
        <cylinderGeometry args={[0.05, 0.09, 1.35, 16]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.35} metalness={0.25} />
      </mesh>
      {/* Nacelle */}
      <mesh position={[0, 0.72, 0.05]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.08, 0.09, 0.3, 16]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.4} roughness={0.3} />
      </mesh>
      {/* Blades */}
      <group ref={rotorRef} position={[0, 0.72, 0.22]}>
        {[0, 1, 2].map((i) => (
          <group key={i} rotation={[0, 0, (i * Math.PI * 2) / 3]}>
            <mesh position={[0, 0.42, 0]}>
              <boxGeometry args={[0.08, 0.82, 0.02]} />
              <meshStandardMaterial color="#f8fafc" roughness={0.25} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  )
}

export interface ThreeDWindTurbineTileProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDWindTurbineTile({
  surface = "obsidian",
  className,
}: ThreeDWindTurbineTileProps) {
  const [idx, setIdx] = React.useState(1)
  const sp = SPEEDS[idx]

  return (
    <VelocityWidget
      size="sm"
      surface={surface}
      className={cn("p-3.5 justify-between overflow-hidden", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Wind className="size-3.5 text-sky-400" />
          <span className="text-[11px] font-medium text-neutral-400">Turbine</span>
        </div>
        <span className="text-[11px] font-mono tabular-nums text-emerald-400">
          {sp.mw}
        </span>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 0.25, 2.75]} fov={42} ariaLabel="3D Wind Turbine Tile">
          <VelocityStudioLights accentColor="#38bdf8" />
          <TurbineScene rps={sp.rps} />
        </Velocity3DCanvas>
      </div>

      <div className="grid grid-cols-3 gap-1">
        {SPEEDS.map((s, i) => (
          <button
            key={s.label}
            type="button"
            onClick={() => setIdx(i)}
            className={cn(
              "rounded-md py-0.5 text-[9px] font-medium transition-colors",
              i === idx ? "bg-sky-500/20 text-sky-400" : "text-neutral-400"
            )}
          >
            {s.label}
          </button>
        ))}
      </div>
    </VelocityWidget>
  )
}
