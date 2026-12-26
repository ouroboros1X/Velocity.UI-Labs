"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { Radar } from "lucide-react"
import {
  VelocityWidget,
  VelocityWidgetBadge,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

const REGIONS = [
  { id: "bom1", latency: "14ms", pos: [0.65, 0.08, 0.35] as [number, number, number] },
  { id: "sin1", latency: "38ms", pos: [-0.7, 0.08, 0.5] as [number, number, number] },
  { id: "fra1", latency: "92ms", pos: [-0.25, 0.08, -0.82] as [number, number, number] },
  { id: "iad1", latency: "118ms", pos: [0.85, 0.08, -0.45] as [number, number, number] },
]

function RadarScene({ selected }: { selected: number }) {
  const sweepRef = React.useRef<THREE.Mesh>(null)

  useFrame((_, delta) => {
    if (sweepRef.current) {
      sweepRef.current.rotation.y -= delta * 1.4
    }
  })

  return (
    <group rotation={[0.45, 0, 0]} position={[0, -0.1, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.35, 0.37, 48]} />
        <meshBasicMaterial color="#10b981" transparent opacity={0.35} side={THREE.DoubleSide} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.75, 0.77, 48]} />
        <meshBasicMaterial color="#10b981" transparent opacity={0.28} side={THREE.DoubleSide} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.15, 1.18, 48]} />
        <meshBasicMaterial color="#10b981" transparent opacity={0.22} side={THREE.DoubleSide} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
        <circleGeometry args={[1.2, 48]} />
        <meshStandardMaterial color="#06121b" transparent opacity={0.85} />
      </mesh>

      <mesh ref={sweepRef} position={[0, 0.02, 0]}>
        <coneGeometry args={[1.15, 0.04, 24, 1, false, 0, Math.PI / 3]} />
        <meshBasicMaterial color="#34d399" transparent opacity={0.28} side={THREE.DoubleSide} />
      </mesh>

      {REGIONS.map((r, i) => (
        <mesh key={r.id} position={r.pos}>
          <sphereGeometry args={[i === selected ? 0.08 : 0.055, 12, 12]} />
          <meshBasicMaterial color={i === selected ? "#38bdf8" : "#10b981"} />
        </mesh>
      ))}
    </group>
  )
}

export interface ThreeDEdgeLatencyRadarProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDEdgeLatencyRadar({
  surface = "obsidian",
  className,
}: ThreeDEdgeLatencyRadarProps) {
  const [selected, setSelected] = React.useState(0)
  const region = REGIONS[selected]

  return (
    <VelocityWidget
      size="md"
      surface={surface}
      className={cn("p-4 justify-between overflow-hidden", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-medium text-neutral-400">
          <Radar className="size-3.5 text-emerald-400" />
          <span>Edge Latency Radar</span>
        </div>
        <VelocityWidgetBadge className="text-emerald-400 border-emerald-500/25 bg-emerald-500/10 tabular-nums">
          {region.id} · {region.latency}
        </VelocityWidgetBadge>
      </div>

      <div className="flex items-center gap-3 flex-1 min-h-0">
        <div className="h-full flex-1 min-h-0">
          <Velocity3DCanvas cameraPosition={[0, 1.3, 2.7]} fov={40} ariaLabel="3D Edge Latency Radar">
            <VelocityStudioLights accentColor="#10b981" />
            <RadarScene selected={selected} />
          </Velocity3DCanvas>
        </div>
        <div className="flex flex-col gap-1 shrink-0">
          {REGIONS.map((r, idx) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setSelected(idx)}
              className={cn(
                "flex items-center justify-between gap-3 rounded-lg px-2.5 py-1 text-[11px] font-mono transition-colors",
                idx === selected
                  ? "bg-emerald-500/20 text-emerald-400"
                  : "bg-black/[0.04] dark:bg-white/[0.04] text-neutral-400 hover:text-white"
              )}
            >
              <span>{r.id}</span>
              <span className="tabular-nums">{r.latency}</span>
            </button>
          ))}
        </div>
      </div>
    </VelocityWidget>
  )
}
