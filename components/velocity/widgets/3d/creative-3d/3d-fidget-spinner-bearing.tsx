"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { Loader } from "lucide-react"
import {
  VelocityWidget,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

function TriSpinnerScene({ boost, onRpmSample }: { boost: number; onRpmSample?: (rpm: number) => void }) {
  const ref = React.useRef<THREE.Group>(null)
  const velRef = React.useRef(4.5)

  React.useEffect(() => {
    if (boost > 0) velRef.current = Math.min(28, velRef.current + 12)
  }, [boost])

  useFrame((_, delta) => {
    velRef.current = Math.max(0.8, velRef.current * Math.pow(0.82, delta))
    if (ref.current) ref.current.rotation.z -= velRef.current * delta
    void onRpmSample
  })

  return (
    <group ref={ref}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.28, 0.28, 0.16, 24]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.95} roughness={0.12} />
      </mesh>
      {[0, 1, 2].map((i) => {
        const a = (i * Math.PI * 2) / 3
        const x = Math.cos(a) * 0.65
        const y = Math.sin(a) * 0.65
        return (
          <group key={i} position={[x, y, 0]}>
            <mesh rotation={[0, 0, a]}>
              <boxGeometry args={[0.68, 0.24, 0.1]} />
              <meshStandardMaterial color="#18181b" metalness={0.75} roughness={0.22} />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.26, 0.26, 0.14, 24]} />
              <meshStandardMaterial color="#10b981" metalness={0.85} roughness={0.18} />
            </mesh>
          </group>
        )
      })}
    </group>
  )
}

export interface ThreeDFidgetSpinnerBearingProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDFidgetSpinnerBearing({
  surface = "obsidian",
  className,
}: ThreeDFidgetSpinnerBearingProps) {
  const [boost, setBoost] = React.useState(0)
  const [flicks, setFlicks] = React.useState(1)

  const handleFlick = () => {
    setBoost((b) => b + 1)
    setFlicks((f) => f + 1)
  }

  return (
    <VelocityWidget
      size="sm"
      surface={surface}
      onClick={handleFlick}
      className={cn("p-3.5 justify-between overflow-hidden cursor-pointer", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Loader className="size-3.5 text-emerald-400" />
          <span className="text-[11px] font-medium text-neutral-400">Bearing</span>
        </div>
        <span className="text-[10px] font-mono tabular-nums text-emerald-400">
          {Math.min(1800, 240 + flicks * 180)} RPM
        </span>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 0, 2.75]} fov={40} ariaLabel="3D Fidget Spinner Bearing">
          <VelocityStudioLights accentColor="#10b981" />
          <TriSpinnerScene boost={boost} />
        </Velocity3DCanvas>
      </div>

      <div className="text-[10px] text-neutral-400 text-center">Click to flick bearing</div>
    </VelocityWidget>
  )
}
