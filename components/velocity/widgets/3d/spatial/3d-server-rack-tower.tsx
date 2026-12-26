"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { Server } from "lucide-react"
import {
  VelocityWidget,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

const BLADES = [
  { id: "Node-01", cpu: 34, ram: 52, status: "ok" },
  { id: "Node-02", cpu: 78, ram: 84, status: "warn" },
  { id: "Node-03", cpu: 41, ram: 61, status: "ok" },
  { id: "Node-04", cpu: 29, ram: 47, status: "ok" },
]

function ServerBlade({
  index,
  y,
  hovered,
  status,
  onHover,
}: {
  index: number
  y: number
  hovered: boolean
  status: string
  onHover: (idx: number | null) => void
}) {
  const ref = React.useRef<THREE.Group>(null)
  const ledRef = React.useRef<THREE.MeshBasicMaterial>(null)

  useFrame(({ clock }, delta) => {
    if (ref.current) {
      const targetZ = hovered ? 0.35 : 0
      ref.current.position.z = THREE.MathUtils.lerp(ref.current.position.z, targetZ, Math.min(1, delta * 10))
    }
    if (ledRef.current) {
      const pulse = 0.55 + 0.45 * Math.sin(clock.elapsedTime * (status === "warn" ? 6 : 2.5) + index)
      ledRef.current.opacity = pulse
    }
  })

  return (
    <group
      ref={ref}
      position={[0, y, 0]}
      onPointerOver={(e) => {
        e.stopPropagation()
        onHover(index)
      }}
      onPointerOut={() => onHover(null)}
    >
      <mesh>
        <boxGeometry args={[1.65, 0.24, 1.05]} />
        <meshStandardMaterial
          color={hovered ? "#1e293b" : "#0f172a"}
          metalness={0.65}
          roughness={0.3}
        />
      </mesh>
      <mesh position={[-0.64, 0, 0.535]}>
        <sphereGeometry args={[0.045, 10, 10]} />
        <meshBasicMaterial
          ref={ledRef}
          color={status === "warn" ? "#f59e0b" : "#10b981"}
          transparent
        />
      </mesh>
      <mesh position={[0.2, 0, 0.53]}>
        <boxGeometry args={[0.9, 0.06, 0.02]} />
        <meshBasicMaterial color={hovered ? "#38bdf8" : "#334155"} />
      </mesh>
    </group>
  )
}

function RackScene({
  activeIdx,
  setActiveIdx,
}: {
  activeIdx: number
  setActiveIdx: (idx: number) => void
}) {
  const [hovered, setHovered] = React.useState<number | null>(null)
  const rigRef = React.useRef<THREE.Group>(null)

  useFrame(({ clock }) => {
    if (rigRef.current) {
      rigRef.current.rotation.y = -0.45 + Math.sin(clock.elapsedTime * 0.4) * 0.08
    }
  })

  return (
    <group ref={rigRef} rotation={[0.28, -0.45, 0]}>
      {BLADES.map((blade, idx) => (
        <ServerBlade
          key={blade.id}
          index={idx}
          y={(1.5 - idx) * 0.34}
          hovered={hovered === idx || (hovered === null && activeIdx === idx)}
          status={blade.status}
          onHover={(v) => {
            setHovered(v)
            if (v !== null) setActiveIdx(v)
          }}
        />
      ))}
    </group>
  )
}

export interface ThreeDServerRackTowerProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDServerRackTower({
  surface = "obsidian",
  className,
}: ThreeDServerRackTowerProps) {
  const [activeIdx, setActiveIdx] = React.useState(0)
  const blade = BLADES[activeIdx]

  return (
    <VelocityWidget
      size="sm"
      surface={surface}
      className={cn("p-3.5 justify-between overflow-hidden", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Server className="size-3.5 text-emerald-400" />
          <span className="text-[11px] font-medium text-neutral-400">
            Rack Tower
          </span>
        </div>
        <button
          type="button"
          onClick={() => setActiveIdx((i) => (i + 1) % BLADES.length)}
          className="text-[10px] font-mono text-sky-400 hover:underline"
        >
          {blade.id}
        </button>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 0.25, 3.2]} fov={38} ariaLabel="3D Server Rack Tower">
          <VelocityStudioLights accentColor="#38bdf8" />
          <RackScene activeIdx={activeIdx} setActiveIdx={setActiveIdx} />
        </Velocity3DCanvas>
      </div>

      <div className="flex items-center justify-between text-[10px] tabular-nums">
        <span className="text-neutral-400">
          CPU <strong className="text-neutral-900 dark:text-white">{blade.cpu}%</strong>
        </span>
        <span className="text-neutral-400">
          RAM <strong className="text-emerald-400">{blade.ram}%</strong>
        </span>
      </div>
    </VelocityWidget>
  )
}
