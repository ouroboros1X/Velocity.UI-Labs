"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { Compass } from "lucide-react"
import {
  VelocityWidget,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

function GyroScene({ headingRad }: { headingRad: number }) {
  const outerRef = React.useRef<THREE.Mesh>(null)
  const midRef = React.useRef<THREE.Mesh>(null)
  const needleRef = React.useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    if (outerRef.current) outerRef.current.rotation.x += delta * 0.45
    if (midRef.current) midRef.current.rotation.y += delta * 0.7
    if (needleRef.current) {
      needleRef.current.rotation.y = THREE.MathUtils.lerp(
        needleRef.current.rotation.y,
        headingRad,
        Math.min(1, delta * 8)
      )
    }
  })

  return (
    <group>
      <mesh ref={outerRef}>
        <torusGeometry args={[1.05, 0.045, 16, 48]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.85} roughness={0.2} />
      </mesh>
      <mesh ref={midRef} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[0.82, 0.04, 16, 48]} />
        <meshStandardMaterial color="#38bdf8" metalness={0.75} roughness={0.25} />
      </mesh>
      <group ref={needleRef}>
        <mesh position={[0, 0, 0.32]} rotation={[Math.PI / 2, 0, 0]}>
          <coneGeometry args={[0.1, 0.6, 8]} />
          <meshStandardMaterial color="#f43f5e" emissive="#e11d48" emissiveIntensity={0.4} />
        </mesh>
        <mesh position={[0, 0, -0.25]} rotation={[-Math.PI / 2, 0, 0]}>
          <coneGeometry args={[0.08, 0.45, 8]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.7} roughness={0.25} />
        </mesh>
      </group>
    </group>
  )
}

export interface ThreeDCompassGyroSphereProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDCompassGyroSphere({
  surface = "obsidian",
  className,
}: ThreeDCompassGyroSphereProps) {
  const [deg, setDeg] = React.useState(245)

  const dirLabel =
    deg >= 337 || deg < 23
      ? "N"
      : deg < 68
        ? "NE"
        : deg < 113
          ? "E"
          : deg < 158
            ? "SE"
            : deg < 203
              ? "S"
              : deg < 248
                ? "WSW"
                : deg < 293
                  ? "W"
                  : "NW"

  return (
    <VelocityWidget
      size="sm"
      surface={surface}
      className={cn("p-3.5 justify-between overflow-hidden", className)}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        const cx = r.left + r.width / 2
        const cy = r.top + r.height / 2
        const angle = (Math.atan2(e.clientY - cy, e.clientX - cx) * 180) / Math.PI
        setDeg(Math.round((angle + 360) % 360))
      }}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Compass className="size-3.5 text-sky-400" />
          <span className="text-[11px] font-medium text-neutral-400">Gyro</span>
        </div>
        <span className="text-[11px] font-mono tabular-nums font-semibold text-neutral-900 dark:text-white">
          {deg}° {dirLabel}
        </span>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 0.35, 3.0]} fov={40} ariaLabel="3D Compass Gyro Sphere">
          <VelocityStudioLights accentColor="#38bdf8" />
          <GyroScene headingRad={(deg * Math.PI) / 180} />
        </Velocity3DCanvas>
      </div>

      <div className="text-[10px] text-neutral-400 text-center">
        Move cursor to steer gimbal
      </div>
    </VelocityWidget>
  )
}
