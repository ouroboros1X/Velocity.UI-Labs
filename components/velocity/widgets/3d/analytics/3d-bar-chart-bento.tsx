"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { BarChart3 } from "lucide-react"
import {
  VelocityWidget,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

const DAYS = [
  { day: "Mon", val: 4200, h: 0.65 },
  { day: "Tue", val: 5800, h: 0.92 },
  { day: "Wed", val: 4900, h: 0.78 },
  { day: "Thu", val: 7400, h: 1.18 },
  { day: "Fri", val: 8900, h: 1.42 },
  { day: "Sat", val: 6400, h: 1.02 },
  { day: "Sun", val: 9600, h: 1.54 },
]

function AnimatedBar({
  x,
  targetH,
  active,
  onHover,
}: {
  x: number
  targetH: number
  active: boolean
  onHover: () => void
}) {
  const meshRef = React.useRef<THREE.Mesh>(null)

  useFrame((_, delta) => {
    if (!meshRef.current) return
    const goal = active ? targetH + 0.18 : targetH
    meshRef.current.scale.y = THREE.MathUtils.lerp(meshRef.current.scale.y, goal, Math.min(1, delta * 10))
    meshRef.current.position.y = meshRef.current.scale.y * 0.5 - 0.65
  })

  return (
    <mesh
      ref={meshRef}
      position={[x, 0, 0]}
      onPointerOver={(e) => {
        e.stopPropagation()
        onHover()
      }}
    >
      <boxGeometry args={[0.26, 1, 0.26]} />
      <meshStandardMaterial
        color={active ? "#38bdf8" : "#10b981"}
        emissive={active ? "#0284c7" : "#059669"}
        emissiveIntensity={active ? 0.55 : 0.2}
        metalness={0.35}
        roughness={0.25}
      />
    </mesh>
  )
}

function BarChartScene({
  activeIdx,
  setActiveIdx,
}: {
  activeIdx: number
  setActiveIdx: (i: number) => void
}) {
  const groupRef = React.useRef<THREE.Group>(null)
  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(clock.elapsedTime * 0.35) * 0.14
    }
  })
  return (
    <group ref={groupRef} rotation={[0.18, -0.15, 0]}>
      {DAYS.map((d, i) => (
        <AnimatedBar
          key={d.day}
          x={(i - 3) * 0.42}
          targetH={d.h}
          active={activeIdx === i}
          onHover={() => setActiveIdx(i)}
        />
      ))}
    </group>
  )
}

export interface ThreeDBarChartBentoProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDBarChartBento({
  surface = "obsidian",
  className,
}: ThreeDBarChartBentoProps) {
  const [activeIdx, setActiveIdx] = React.useState(6)
  const item = DAYS[activeIdx]

  return (
    <VelocityWidget
      size="md"
      surface={surface}
      className={cn("p-4 justify-between overflow-hidden", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-medium text-neutral-400">
          <BarChart3 className="size-3.5 text-emerald-400" />
          <span>Weekly Extruded Volume</span>
        </div>
        <div className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold tabular-nums text-emerald-400">
          {item.day}: ${item.val.toLocaleString()}
        </div>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 0.45, 3.25]} fov={38} ariaLabel="3D Bar Chart Bento">
          <VelocityStudioLights accentColor="#10b981" />
          <BarChartScene activeIdx={activeIdx} setActiveIdx={setActiveIdx} />
        </Velocity3DCanvas>
      </div>

      <div className="flex items-center justify-between gap-1 text-[10px] text-neutral-400">
        {DAYS.map((d, i) => (
          <button
            key={d.day}
            type="button"
            onClick={() => setActiveIdx(i)}
            className={cn(
              "px-1.5 py-0.5 rounded transition-colors",
              i === activeIdx ? "bg-sky-500/20 text-sky-400 font-semibold" : "hover:text-white"
            )}
          >
            {d.day}
          </button>
        ))}
      </div>
    </VelocityWidget>
  )
}
