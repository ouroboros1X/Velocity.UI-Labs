"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { Layers } from "lucide-react"
import {
  VelocityWidget,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

const ZONES = [
  { name: "Lab A", temp: "22°C", occ: 6, pos: [-0.65, 0, -0.35] as [number, number, number], size: [1.0, 0.35, 0.8] as [number, number, number], color: "#10b981" },
  { name: "Lounge", temp: "24°C", occ: 3, pos: [0.55, 0, -0.35] as [number, number, number], size: [1.15, 0.3, 0.8] as [number, number, number], color: "#38bdf8" },
  { name: "Pod B", temp: "26°C", occ: 9, pos: [-0.05, 0, 0.55] as [number, number, number], size: [2.2, 0.4, 0.7] as [number, number, number], color: "#f59e0b" },
]

function FloorplanScene({ selected, setSelected }: { selected: number; setSelected: (i: number) => void }) {
  const grp = React.useRef<THREE.Group>(null)
  useFrame(({ clock }) => {
    if (grp.current) grp.current.rotation.y = Math.sin(clock.elapsedTime * 0.35) * 0.12
  })

  return (
    <group ref={grp} rotation={[0.55, -0.25, 0]}>
      {ZONES.map((z, i) => (
        <mesh
          key={z.name}
          position={[z.pos[0], i === selected ? 0.14 : 0, z.pos[2]]}
          onClick={(e) => {
            e.stopPropagation()
            setSelected(i)
          }}
        >
          <boxGeometry args={z.size} />
          <meshStandardMaterial
            color={z.color}
            emissive={z.color}
            emissiveIntensity={i === selected ? 0.55 : 0.15}
            transparent
            opacity={0.85}
          />
        </mesh>
      ))}
    </group>
  )
}

export interface ThreeDFloorplanHeatmapProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDFloorplanHeatmap({
  surface = "obsidian",
  className,
}: ThreeDFloorplanHeatmapProps) {
  const [selected, setSelected] = React.useState(0)
  const zone = ZONES[selected]

  return (
    <VelocityWidget
      size="md"
      surface={surface}
      className={cn("p-4 justify-between overflow-hidden", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-medium text-neutral-400">
          <Layers className="size-3.5 text-amber-400" />
          <span>Floorplan Thermal · {zone.name}</span>
        </div>
        <span className="text-[11px] font-mono tabular-nums text-amber-400">
          {zone.temp} · {zone.occ} ppl
        </span>
      </div>

      <div className="flex items-center gap-3 flex-1 min-h-0">
        <div className="h-full flex-1 min-h-0">
          <Velocity3DCanvas cameraPosition={[0, 1.4, 2.75]} fov={40} ariaLabel="3D Floorplan Heatmap">
            <VelocityStudioLights accentColor={zone.color} />
            <FloorplanScene selected={selected} setSelected={setSelected} />
          </Velocity3DCanvas>
        </div>
        <div className="flex flex-col gap-1 shrink-0">
          {ZONES.map((z, i) => (
            <button
              key={z.name}
              type="button"
              onClick={() => setSelected(i)}
              className={cn(
                "rounded-lg px-2.5 py-1 text-[10px] font-medium text-left transition-colors",
                i === selected ? "bg-white/15 text-neutral-900 dark:text-white" : "text-neutral-400"
              )}
            >
              {z.name}
            </button>
          ))}
        </div>
      </div>
    </VelocityWidget>
  )
}
