"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { PieChart } from "lucide-react"
import {
  VelocityWidget,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

const SEGMENTS = [
  { name: "Direct", share: 38, color: "#10b981", arc: Math.PI * 0.76, start: 0 },
  { name: "Search", share: 29, color: "#38bdf8", arc: Math.PI * 0.58, start: Math.PI * 0.76 },
  { name: "Social", share: 19, color: "#a855f7", arc: Math.PI * 0.38, start: Math.PI * 1.34 },
  { name: "Referral", share: 14, color: "#f59e0b", arc: Math.PI * 0.28, start: Math.PI * 1.72 },
]

function SegmentArc({
  seg,
  active,
  onSelect,
}: {
  seg: (typeof SEGMENTS)[number]
  active: boolean
  onSelect: () => void
}) {
  const ref = React.useRef<THREE.Mesh>(null)
  const midAngle = seg.start + seg.arc * 0.5

  useFrame((_, delta) => {
    if (!ref.current) return
    const dist = active ? 0.14 : 0
    ref.current.position.x = THREE.MathUtils.lerp(ref.current.position.x, Math.cos(midAngle) * dist, delta * 8)
    ref.current.position.y = THREE.MathUtils.lerp(ref.current.position.y, Math.sin(midAngle) * dist, delta * 8)
  })

  return (
    <mesh
      ref={ref}
      rotation={[0, 0, seg.start]}
      onPointerOver={(e) => {
        e.stopPropagation()
        onSelect()
      }}
      onClick={(e) => {
        e.stopPropagation()
        onSelect()
      }}
    >
      <torusGeometry args={[0.85, 0.24, 20, 32, seg.arc - 0.06]} />
      <meshStandardMaterial
        color={seg.color}
        roughness={0.22}
        metalness={0.45}
        emissive={seg.color}
        emissiveIntensity={active ? 0.35 : 0.08}
      />
    </mesh>
  )
}

function DonutScene({
  activeIdx,
  setActiveIdx,
  tilt,
}: {
  activeIdx: number
  setActiveIdx: (i: number) => void
  tilt: { x: number; y: number }
}) {
  const ref = React.useRef<THREE.Group>(null)
  useFrame(({ clock }, delta) => {
    if (!ref.current) return
    ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, 0.4 + tilt.y * 0.28, delta * 6)
    ref.current.rotation.y = THREE.MathUtils.lerp(ref.current.rotation.y, Math.sin(clock.elapsedTime * 0.4) * 0.25 + tilt.x * 0.32, delta * 6)
  })

  return (
    <group ref={ref}>
      {SEGMENTS.map((s, i) => (
        <SegmentArc
          key={s.name}
          seg={s}
          active={activeIdx === i}
          onSelect={() => setActiveIdx(i)}
        />
      ))}
    </group>
  )
}

export interface ThreeDDonutAllocationProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDDonutAllocation({
  surface = "obsidian",
  className,
}: ThreeDDonutAllocationProps) {
  const [activeIdx, setActiveIdx] = React.useState(0)
  const [tilt, setTilt] = React.useState({ x: 0, y: 0 })
  const active = SEGMENTS[activeIdx]

  return (
    <VelocityWidget
      size="sm"
      surface={surface}
      className={cn("p-3.5 justify-between overflow-hidden", className)}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        setTilt({
          x: ((e.clientX - r.left) / r.width) * 2 - 1,
          y: ((e.clientY - r.top) / r.height) * 2 - 1,
        })
      }}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
    >
      <div className="flex items-center justify-between gap-1">
        <div className="flex items-center gap-1.5">
          <PieChart className="size-3.5 text-emerald-400" />
          <span className="text-[11px] font-medium text-neutral-400">Channels</span>
        </div>
        <span className="text-[11px] font-semibold tabular-nums text-neutral-900 dark:text-white">
          {active.share}%
        </span>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 0, 3.05]} fov={42} ariaLabel="3D Donut Allocation">
          <VelocityStudioLights accentColor={active.color} />
          <DonutScene activeIdx={activeIdx} setActiveIdx={setActiveIdx} tilt={tilt} />
        </Velocity3DCanvas>
      </div>

      <div className="flex items-center justify-between text-[10px]">
        <button
          type="button"
          onClick={() => setActiveIdx((i) => (i + 1) % SEGMENTS.length)}
          className="font-medium text-neutral-900 dark:text-white hover:text-emerald-400"
        >
          {active.name} Traffic
        </button>
        <span className="text-neutral-400">Click / hover</span>
      </div>
    </VelocityWidget>
  )
}
