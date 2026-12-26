"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { Clock } from "lucide-react"
import {
  VelocityWidget,
  Velocity3DCanvas,
  VelocityStudioLights,
  useLiveClock,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

function WatchDialScene({ hours, minutes, seconds }: { hours: number; minutes: number; seconds: number }) {
  const secRef = React.useRef<THREE.Group>(null)
  const minRef = React.useRef<THREE.Group>(null)
  const hrRef = React.useRef<THREE.Group>(null)
  const watchRef = React.useRef<THREE.Group>(null)

  useFrame(({ clock }) => {
    const secA = -((seconds % 60) / 60) * Math.PI * 2
    const minA = -((minutes + seconds / 60) / 60) * Math.PI * 2
    const hrA = -(((hours % 12) + minutes / 60) / 12) * Math.PI * 2
    if (secRef.current) secRef.current.rotation.z = secA
    if (minRef.current) minRef.current.rotation.z = minA
    if (hrRef.current) hrRef.current.rotation.z = hrA
    if (watchRef.current) {
      watchRef.current.rotation.y = Math.sin(clock.elapsedTime * 0.6) * 0.16
      watchRef.current.rotation.x = Math.cos(clock.elapsedTime * 0.5) * 0.08
    }
  })

  return (
    <group ref={watchRef}>
      <mesh>
        <torusGeometry args={[1.05, 0.1, 20, 48]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.18} />
      </mesh>
      <mesh position={[0, 0, -0.04]}>
        <cylinderGeometry args={[0.98, 0.98, 0.08, 48]} />
        <meshStandardMaterial color="#0b0f19" roughness={0.3} metalness={0.4} />
      </mesh>
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2
        return (
          <mesh key={i} position={[Math.sin(a) * 0.82, Math.cos(a) * 0.82, 0.02]}>
            <boxGeometry args={[i % 3 === 0 ? 0.05 : 0.025, i % 3 === 0 ? 0.12 : 0.07, 0.02]} />
            <meshBasicMaterial color="#e2e8f0" />
          </mesh>
        )
      })}
      <group ref={hrRef} position={[0, 0, 0.05]}>
        <mesh position={[0, 0.24, 0]}>
          <boxGeometry args={[0.06, 0.5, 0.02]} />
          <meshStandardMaterial color="#f8fafc" metalness={0.7} roughness={0.2} />
        </mesh>
      </group>
      <group ref={minRef} position={[0, 0, 0.08]}>
        <mesh position={[0, 0.34, 0]}>
          <boxGeometry args={[0.04, 0.7, 0.02]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.7} roughness={0.2} />
        </mesh>
      </group>
      <group ref={secRef} position={[0, 0, 0.11]}>
        <mesh position={[0, 0.36, 0]}>
          <boxGeometry args={[0.02, 0.78, 0.02]} />
          <meshBasicMaterial color="#f43f5e" />
        </mesh>
      </group>
    </group>
  )
}

export interface ThreeDGlassAnalogClockProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDGlassAnalogClock({
  surface = "obsidian",
  className,
}: ThreeDGlassAnalogClockProps) {
  const { hours24, minutes, seconds, formatted } = useLiveClock()

  return (
    <VelocityWidget
      size="sm"
      surface={surface}
      className={cn("p-3.5 justify-between overflow-hidden", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Clock className="size-3.5 text-rose-400" />
          <span className="text-[11px] font-medium text-neutral-400">Chronograph</span>
        </div>
        <span className="text-[10px] font-mono tabular-nums text-neutral-300">
          {formatted}
        </span>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 0, 2.75]} fov={42} ariaLabel="3D Glass Analog Clock">
          <VelocityStudioLights accentColor="#f43f5e" />
          <WatchDialScene hours={hours24} minutes={minutes} seconds={seconds} />
        </Velocity3DCanvas>
      </div>
    </VelocityWidget>
  )
}
