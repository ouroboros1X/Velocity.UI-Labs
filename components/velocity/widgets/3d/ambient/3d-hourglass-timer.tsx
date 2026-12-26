"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { Hourglass } from "lucide-react"
import {
  VelocityWidget,
  Velocity3DCanvas,
  VelocityStudioLights,
  useCountdown,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

function HourglassScene({ progress, flipped }: { progress: number; flipped: number }) {
  const glassRef = React.useRef<THREE.Group>(null)
  const grainRef = React.useRef<THREE.Mesh>(null)

  useFrame(({ clock }, delta) => {
    if (glassRef.current) {
      glassRef.current.rotation.z = THREE.MathUtils.lerp(
        glassRef.current.rotation.z,
        flipped * Math.PI,
        delta * 6
      )
      glassRef.current.rotation.y += delta * 0.4
    }
    if (grainRef.current) {
      const cycle = (clock.elapsedTime * 1.8) % 1
      grainRef.current.position.y = 0.05 - cycle * 0.72
    }
  })

  const topScale = Math.max(0.08, 1 - progress)
  const botScale = Math.max(0.08, progress)

  return (
    <group ref={glassRef}>
      {/* Top & bottom glass cones */}
      <mesh position={[0, 0.48, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.62, 0.92, 24, 1, true]} />
        <meshStandardMaterial color="#cbd5e1" transparent opacity={0.28} roughness={0.1} metalness={0.2} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, -0.48, 0]}>
        <coneGeometry args={[0.62, 0.92, 24, 1, true]} />
        <meshStandardMaterial color="#cbd5e1" transparent opacity={0.28} roughness={0.1} metalness={0.2} side={THREE.DoubleSide} />
      </mesh>
      {/* Top & Bottom caps */}
      <mesh position={[0, 0.96, 0]}>
        <cylinderGeometry args={[0.68, 0.68, 0.08, 24]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.85} roughness={0.2} />
      </mesh>
      <mesh position={[0, -0.96, 0]}>
        <cylinderGeometry args={[0.68, 0.68, 0.08, 24]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.85} roughness={0.2} />
      </mesh>
      {/* Sand volumes */}
      <mesh position={[0, 0.36, 0]} scale={[topScale, topScale, topScale]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.48, 0.66, 20]} />
        <meshStandardMaterial color="#f59e0b" emissive="#d97706" emissiveIntensity={0.35} />
      </mesh>
      <mesh position={[0, -0.78 + botScale * 0.25, 0]} scale={[botScale, botScale, botScale]}>
        <coneGeometry args={[0.5, 0.64, 20]} />
        <meshStandardMaterial color="#fbbf24" emissive="#f59e0b" emissiveIntensity={0.35} />
      </mesh>
      <mesh ref={grainRef} position={[0, -0.2, 0]}>
        <sphereGeometry args={[0.045, 8, 8]} />
        <meshBasicMaterial color="#fde68a" />
      </mesh>
    </group>
  )
}

export interface ThreeDHourglassTimerProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDHourglassTimer({
  surface = "obsidian",
  className,
}: ThreeDHourglassTimerProps) {
  const { formatted, progress, running, toggle, reset } = useCountdown(120)
  const [flipped, setFlipped] = React.useState(0)

  const handleFlip = () => {
    setFlipped((f) => f + 1)
    reset(120)
    toggle()
  }

  return (
    <VelocityWidget
      size="sm"
      surface={surface}
      className={cn("p-3.5 justify-between overflow-hidden", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Hourglass className="size-3.5 text-amber-400" />
          <span className="text-[11px] font-medium text-neutral-400">Sandglass</span>
        </div>
        <span className="text-[11px] font-mono tabular-nums font-semibold text-neutral-900 dark:text-white">
          {formatted}
        </span>
      </div>

      <div className="flex-1 min-h-0 -mx-2 cursor-pointer" onClick={handleFlip}>
        <Velocity3DCanvas cameraPosition={[0, 0, 2.85]} fov={40} ariaLabel="3D Hourglass Timer">
          <VelocityStudioLights accentColor="#f59e0b" />
          <HourglassScene progress={progress} flipped={flipped} />
        </Velocity3DCanvas>
      </div>

      <div className="flex items-center justify-between text-[10px]">
        <button
          type="button"
          onClick={toggle}
          className="font-semibold text-amber-400 hover:underline"
        >
          {running ? "Pause" : "Start"}
        </button>
        <button
          type="button"
          onClick={handleFlip}
          className="text-neutral-400 hover:text-white"
        >
          Click to flip
        </button>
      </div>
    </VelocityWidget>
  )
}
