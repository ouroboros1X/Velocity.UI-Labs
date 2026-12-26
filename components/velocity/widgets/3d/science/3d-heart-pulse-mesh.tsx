"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { HeartPulse } from "lucide-react"
import {
  VelocityWidget,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

function HeartMesh({ bpm }: { bpm: number }) {
  const ref = React.useRef<THREE.Group>(null)

  useFrame(({ clock }, delta) => {
    if (!ref.current) return
    const beatHz = bpm / 60
    const phase = (clock.elapsedTime * beatHz) % 1
    const pulse = phase < 0.2 ? 1 + Math.sin((phase / 0.2) * Math.PI) * 0.16 : 1
    ref.current.scale.setScalar(THREE.MathUtils.lerp(ref.current.scale.x, pulse, delta * 14))
    ref.current.rotation.y += delta * 0.45
  })

  return (
    <group ref={ref}>
      <mesh position={[-0.28, 0.22, 0]}>
        <sphereGeometry args={[0.38, 16, 16]} />
        <meshStandardMaterial color="#f43f5e" emissive="#e11d48" emissiveIntensity={0.45} wireframe />
      </mesh>
      <mesh position={[0.28, 0.22, 0]}>
        <sphereGeometry args={[0.38, 16, 16]} />
        <meshStandardMaterial color="#f43f5e" emissive="#e11d48" emissiveIntensity={0.45} wireframe />
      </mesh>
      <mesh position={[0, -0.22, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.56, 0.85, 8]} />
        <meshStandardMaterial color="#fb7185" emissive="#e11d48" emissiveIntensity={0.45} wireframe />
      </mesh>
    </group>
  )
}

export interface ThreeDHeartPulseMeshProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDHeartPulseMesh({
  surface = "obsidian",
  className,
}: ThreeDHeartPulseMeshProps) {
  const [bpm, setBpm] = React.useState(72)

  return (
    <VelocityWidget
      size="sm"
      surface={surface}
      onClick={() => setBpm((b) => (b >= 132 ? 64 : b + 18))}
      className={cn("p-3.5 justify-between overflow-hidden cursor-pointer", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <HeartPulse className="size-3.5 text-rose-400" />
          <span className="text-[11px] font-medium text-neutral-400">Pulse</span>
        </div>
        <span className="text-xs font-semibold tabular-nums text-rose-400">
          {bpm} BPM
        </span>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 0.05, 2.75]} fov={40} ariaLabel="3D Heart Pulse Mesh">
          <VelocityStudioLights accentColor="#f43f5e" />
          <HeartMesh bpm={bpm} />
        </Velocity3DCanvas>
      </div>

      <div className="text-[10px] text-neutral-400 text-center">Click to step BPM</div>
    </VelocityWidget>
  )
}
