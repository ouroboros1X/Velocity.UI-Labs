"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { Cpu } from "lucide-react"
import {
  VelocityWidget,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

function ChipDieScene({ load }: { load: number }) {
  const chipRef = React.useRef<THREE.Group>(null)
  const coreMatRef = React.useRef<THREE.MeshStandardMaterial>(null)

  useFrame(({ clock }, delta) => {
    if (chipRef.current) {
      chipRef.current.rotation.y += delta * (0.2 + load * 0.008)
    }
    if (coreMatRef.current) {
      const pulse = 0.35 + Math.sin(clock.elapsedTime * (2 + load * 0.08)) * 0.3
      coreMatRef.current.emissiveIntensity = pulse
    }
  })

  return (
    <group ref={chipRef} rotation={[0.55, 0.35, 0]}>
      {/* PCB substrate */}
      <mesh>
        <boxGeometry args={[1.65, 0.12, 1.65]} />
        <meshStandardMaterial color="#0f172a" roughness={0.35} metalness={0.5} />
      </mesh>
      {/* Silicon die */}
      <mesh position={[0, 0.12, 0]}>
        <boxGeometry args={[0.92, 0.12, 0.92]} />
        <meshStandardMaterial
          ref={coreMatRef}
          color="#1e293b"
          emissive={load > 75 ? "#f59e0b" : "#38bdf8"}
          emissiveIntensity={0.45}
          metalness={0.85}
          roughness={0.18}
        />
      </mesh>
      {/* Copper pins */}
      {[-0.6, -0.3, 0, 0.3, 0.6].map((p) => (
        <React.Fragment key={p}>
          <mesh position={[p, 0.02, 0.88]}>
            <boxGeometry args={[0.1, 0.06, 0.16]} />
            <meshStandardMaterial color="#fbbf24" metalness={0.95} roughness={0.15} />
          </mesh>
          <mesh position={[p, 0.02, -0.88]}>
            <boxGeometry args={[0.1, 0.06, 0.16]} />
            <meshStandardMaterial color="#fbbf24" metalness={0.95} roughness={0.15} />
          </mesh>
        </React.Fragment>
      ))}
    </group>
  )
}

export interface ThreeDCpuChipDieProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDCpuChipDie({
  surface = "obsidian",
  className,
}: ThreeDCpuChipDieProps) {
  const [load, setLoad] = React.useState(48)

  return (
    <VelocityWidget
      size="md"
      surface={surface}
      className={cn("p-4 justify-between overflow-hidden", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-medium text-neutral-400">
          <Cpu className="size-3.5 text-sky-400" />
          <span>VLO-M4 Silicon Die</span>
        </div>
        <span className="text-xs font-mono tabular-nums text-sky-400">{load}% Load</span>
      </div>

      <div className="flex items-center gap-3 flex-1 min-h-0">
        <div className="h-full flex-1 min-h-0">
          <Velocity3DCanvas cameraPosition={[0, 1.35, 2.55]} fov={40} ariaLabel="3D CPU Chip Die">
            <VelocityStudioLights accentColor={load > 75 ? "#f59e0b" : "#38bdf8"} />
            <ChipDieScene load={load} />
          </Velocity3DCanvas>
        </div>
        <div className="flex flex-col gap-1.5 w-24 shrink-0">
          <input
            type="range"
            min={15}
            max={98}
            value={load}
            onChange={(e) => setLoad(Number(e.target.value))}
            aria-label="Simulated CPU load"
            className="w-full accent-sky-400 cursor-pointer"
          />
          <div className="text-[10px] tabular-nums text-neutral-400">
            {(3.2 + (load / 100) * 1.4).toFixed(2)} GHz
          </div>
        </div>
      </div>
    </VelocityWidget>
  )
}
