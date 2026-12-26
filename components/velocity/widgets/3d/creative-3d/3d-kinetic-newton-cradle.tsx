"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { Orbit } from "lucide-react"
import {
  VelocityWidget,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

function CradleScene({ boost }: { boost: number }) {
  const leftPivot = React.useRef<THREE.Group>(null)
  const rightPivot = React.useRef<THREE.Group>(null)
  const ampRef = React.useRef(0.55)

  React.useEffect(() => {
    if (boost > 0) ampRef.current = 0.78
  }, [boost])

  useFrame(({ clock }, delta) => {
    ampRef.current = THREE.MathUtils.lerp(ampRef.current, 0.42, delta * 0.6)
    const swing = Math.sin(clock.elapsedTime * 3.8) * ampRef.current
    if (leftPivot.current) leftPivot.current.rotation.z = Math.min(0, swing)
    if (rightPivot.current) rightPivot.current.rotation.z = Math.max(0, swing)
  })

  return (
    <group position={[0, 0.25, 0]}>
      <mesh position={[0, 0.55, 0]}>
        <boxGeometry args={[2.2, 0.08, 0.12]} />
        <meshStandardMaterial color="#475569" metalness={0.85} roughness={0.2} />
      </mesh>
      <group ref={leftPivot} position={[-0.72, 0.55, 0]}>
        <mesh position={[0, -0.45, 0]}>
          <cylinderGeometry args={[0.012, 0.012, 0.9, 6]} />
          <meshBasicMaterial color="#94a3b8" />
        </mesh>
        <mesh position={[0, -0.9, 0]}>
          <sphereGeometry args={[0.18, 20, 20]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.95} roughness={0.08} />
        </mesh>
      </group>
      {[-0.36, 0, 0.36].map((x) => (
        <group key={x} position={[x, 0.55, 0]}>
          <mesh position={[0, -0.45, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 0.9, 6]} />
            <meshBasicMaterial color="#94a3b8" />
          </mesh>
          <mesh position={[0, -0.9, 0]}>
            <sphereGeometry args={[0.18, 20, 20]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.95} roughness={0.08} />
          </mesh>
        </group>
      ))}
      <group ref={rightPivot} position={[0.72, 0.55, 0]}>
        <mesh position={[0, -0.45, 0]}>
          <cylinderGeometry args={[0.012, 0.012, 0.9, 6]} />
          <meshBasicMaterial color="#94a3b8" />
        </mesh>
        <mesh position={[0, -0.9, 0]}>
          <sphereGeometry args={[0.18, 20, 20]} />
          <meshStandardMaterial color="#38bdf8" metalness={0.95} roughness={0.08} />
        </mesh>
      </group>
    </group>
  )
}

export interface ThreeDKineticNewtonCradleProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDKineticNewtonCradle({
  surface = "obsidian",
  className,
}: ThreeDKineticNewtonCradleProps) {
  const [boost, setBoost] = React.useState(0)

  return (
    <VelocityWidget
      size="md"
      surface={surface}
      onClick={() => setBoost((b) => b + 1)}
      className={cn("p-4 justify-between overflow-hidden cursor-pointer", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-medium text-neutral-400">
          <Orbit className="size-3.5 text-sky-400" />
          <span>Kinetic Newton Cradle</span>
        </div>
        <span className="text-[10px] text-neutral-400">Click to impulse</span>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 0, 2.75]} fov={40} ariaLabel="3D Kinetic Newton Cradle">
          <VelocityStudioLights intensity={1.3} accentColor="#38bdf8" />
          <CradleScene boost={boost} />
        </Velocity3DCanvas>
      </div>
    </VelocityWidget>
  )
}
