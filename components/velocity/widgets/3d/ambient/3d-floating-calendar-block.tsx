"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { CalendarDays } from "lucide-react"
import {
  VelocityWidget,
  Velocity3DCanvas,
  VelocityStudioLights,
  useLiveClock,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

function DeskBlockScene({ hovered }: { hovered: boolean }) {
  const ref = React.useRef<THREE.Group>(null)

  useFrame(({ clock }, delta) => {
    if (!ref.current) return
    const targetY = hovered ? 0.38 : Math.sin(clock.elapsedTime * 0.7) * 0.14
    const targetX = hovered ? -0.18 : 0.08
    ref.current.rotation.y = THREE.MathUtils.lerp(ref.current.rotation.y, targetY, delta * 8)
    ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, targetX, delta * 8)
  })

  return (
    <group ref={ref}>
      {/* Stand base */}
      <mesh position={[0, -0.52, -0.08]}>
        <boxGeometry args={[1.45, 0.18, 0.85]} />
        <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.25} />
      </mesh>
      {/* Calendar tablet block */}
      <mesh position={[0, 0.08, 0]} rotation={[-0.14, 0, 0]}>
        <boxGeometry args={[1.25, 1.15, 0.22]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.2} metalness={0.1} />
      </mesh>
      {/* Top month header bar */}
      <mesh position={[0, 0.48, 0.12]} rotation={[-0.14, 0, 0]}>
        <boxGeometry args={[1.25, 0.3, 0.04]} />
        <meshStandardMaterial color="#ef4444" emissive="#dc2626" emissiveIntensity={0.25} />
      </mesh>
      {/* Metallic binding rings */}
      {[-0.36, 0, 0.36].map((x) => (
        <mesh key={x} position={[x, 0.66, 0.06]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.1, 0.025, 12, 24]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.15} />
        </mesh>
      ))}
    </group>
  )
}

export interface ThreeDFloatingCalendarBlockProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDFloatingCalendarBlock({
  surface = "obsidian",
  className,
}: ThreeDFloatingCalendarBlockProps) {
  const { monthShort, dayNumber, weekdayShort } = useLiveClock()
  const [hovered, setHovered] = React.useState(false)

  return (
    <VelocityWidget
      size="sm"
      surface={surface}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      className={cn("p-3.5 justify-between overflow-hidden", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <CalendarDays className="size-3.5 text-rose-400" />
          <span className="text-[11px] font-medium text-neutral-400">
            {weekdayShort} {monthShort}
          </span>
        </div>
        <span className="text-sm font-semibold tabular-nums text-neutral-900 dark:text-white">
          {dayNumber}
        </span>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 0.15, 2.7]} fov={40} ariaLabel="3D Floating Calendar Block">
          <VelocityStudioLights accentColor="#ef4444" />
          <DeskBlockScene hovered={hovered} />
        </Velocity3DCanvas>
      </div>
    </VelocityWidget>
  )
}
