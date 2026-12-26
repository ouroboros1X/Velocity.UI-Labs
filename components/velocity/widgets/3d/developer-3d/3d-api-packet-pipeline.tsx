"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { Workflow } from "lucide-react"
import {
  VelocityWidget,
  VelocityWidgetBadge,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

function PipelineScene() {
  const packetsRef = React.useRef<(THREE.Mesh | null)[]>([])

  useFrame(({ clock }) => {
    const t = clock.elapsedTime * 1.1
    packetsRef.current.forEach((m, i) => {
      if (!m) return
      const prog = (t + i * 0.33) % 1
      m.position.x = -1.45 + prog * 2.9
      m.rotation.x += 0.04
      m.rotation.y += 0.04
    })
  })

  return (
    <group>
      {/* Glass conduit */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.26, 0.26, 3.0, 24, 1, true]} />
        <meshStandardMaterial color="#cbd5e1" transparent opacity={0.18} roughness={0.1} side={THREE.DoubleSide} />
      </mesh>
      {/* Client, Edge, Origin stations */}
      {[-1.4, 0, 1.4].map((x, idx) => (
        <mesh key={idx} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.32, 0.03, 12, 28]} />
          <meshStandardMaterial color={idx === 1 ? "#10b981" : "#38bdf8"} emissive={idx === 1 ? "#059669" : "#0284c7"} emissiveIntensity={0.5} />
        </mesh>
      ))}
      {[0, 1, 2].map((i) => (
        <mesh
          key={i}
          ref={(el) => {
            packetsRef.current[i] = el
          }}
        >
          <boxGeometry args={[0.2, 0.2, 0.2]} />
          <meshStandardMaterial color="#34d399" emissive="#10b981" emissiveIntensity={0.7} />
        </mesh>
      ))}
    </group>
  )
}

export interface ThreeDApiPacketPipelineProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDApiPacketPipeline({
  surface = "obsidian",
  className,
}: ThreeDApiPacketPipelineProps) {
  return (
    <VelocityWidget
      size="md"
      surface={surface}
      className={cn("p-4 justify-between overflow-hidden", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-medium text-neutral-400">
          <Workflow className="size-3.5 text-emerald-400" />
          <span>Client → Edge → Origin</span>
        </div>
        <VelocityWidgetBadge className="text-emerald-400 border-emerald-500/25 bg-emerald-500/10 tabular-nums">
          24ms · 1.8k req/s
        </VelocityWidgetBadge>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 0.25, 2.75]} fov={40} ariaLabel="3D API Packet Pipeline">
          <VelocityStudioLights accentColor="#10b981" />
          <PipelineScene />
        </Velocity3DCanvas>
      </div>
    </VelocityWidget>
  )
}
