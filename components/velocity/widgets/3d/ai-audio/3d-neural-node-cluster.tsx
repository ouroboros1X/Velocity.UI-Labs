"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { OrbitControls } from "@react-three/drei"
import { Network } from "lucide-react"
import {
  VelocityWidget,
  VelocityWidgetBadge,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

const NODES: [number, number, number][] = [
  [0, 0.7, 0],
  [-0.9, 0.2, 0.45],
  [0.85, 0.25, 0.35],
  [-0.55, -0.55, -0.45],
  [0.6, -0.5, -0.5],
  [0, 0.05, -0.85],
  [0, -0.85, 0.3],
]

const EDGES: [number, number][] = [
  [0, 1],
  [0, 2],
  [0, 5],
  [1, 3],
  [1, 6],
  [2, 4],
  [2, 6],
  [3, 5],
  [4, 5],
  [3, 6],
  [4, 6],
]

function NeuralScene({ activeAgent }: { activeAgent: number }) {
  const groupRef = React.useRef<THREE.Group>(null)
  const pulseRef = React.useRef<THREE.Mesh>(null)

  const lineGeom = React.useMemo(() => {
    const pts: THREE.Vector3[] = []
    EDGES.forEach(([a, b]) => {
      pts.push(new THREE.Vector3(...NODES[a]), new THREE.Vector3(...NODES[b]))
    })
    return new THREE.BufferGeometry().setFromPoints(pts)
  }, [])

  React.useEffect(() => () => lineGeom.dispose(), [lineGeom])

  useFrame(({ clock }, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.22
    if (pulseRef.current) {
      const edgeIdx = Math.floor(clock.elapsedTime * 1.4) % EDGES.length
      const t = (clock.elapsedTime * 1.4) % 1
      const [a, b] = EDGES[edgeIdx]
      const va = NODES[a]
      const vb = NODES[b]
      pulseRef.current.position.set(
        THREE.MathUtils.lerp(va[0], vb[0], t),
        THREE.MathUtils.lerp(va[1], vb[1], t),
        THREE.MathUtils.lerp(va[2], vb[2], t)
      )
    }
  })

  return (
    <group ref={groupRef}>
      <lineSegments geometry={lineGeom}>
        <lineBasicMaterial color="#38bdf8" transparent opacity={0.45} />
      </lineSegments>
      {NODES.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <sphereGeometry args={[idx === activeAgent ? 0.14 : 0.09, 14, 14]} />
          <meshStandardMaterial
            color={idx === activeAgent ? "#a855f7" : "#38bdf8"}
            emissive={idx === activeAgent ? "#7e22ce" : "#0284c7"}
            emissiveIntensity={0.65}
          />
        </mesh>
      ))}
      <mesh ref={pulseRef}>
        <sphereGeometry args={[0.055, 10, 10]} />
        <meshBasicMaterial color="#34d399" />
      </mesh>
    </group>
  )
}

export interface ThreeDNeuralNodeClusterProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDNeuralNodeCluster({
  surface = "obsidian",
  className,
}: ThreeDNeuralNodeClusterProps) {
  const [activeAgent, setActiveAgent] = React.useState(0)

  return (
    <VelocityWidget
      size="lg"
      surface={surface}
      className={cn("p-4 justify-between overflow-hidden", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-medium text-neutral-400">
          <Network className="size-3.5 text-violet-400" />
          <span>Agent Mesh Cluster</span>
        </div>
        <VelocityWidgetBadge className="text-violet-400 border-violet-500/25 bg-violet-500/10 tabular-nums">
          7 Nodes · Active #{activeAgent + 1}
        </VelocityWidgetBadge>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 0.1, 3.1]} fov={40} ariaLabel="3D Neural Node Cluster">
          <VelocityStudioLights accentColor="#a855f7" />
          <NeuralScene activeAgent={activeAgent} />
          <OrbitControls enableZoom={false} enablePan={false} />
        </Velocity3DCanvas>
      </div>

      <div className="flex items-center justify-between gap-1 text-[10px]">
        <div className="flex gap-1">
          {NODES.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveAgent(idx)}
              className={cn(
                "px-2 py-0.5 rounded font-mono transition-colors",
                activeAgent === idx
                  ? "bg-violet-500/20 text-violet-400 font-semibold"
                  : "bg-black/[0.05] dark:bg-white/[0.06] text-neutral-400"
              )}
            >
              N{idx + 1}
            </button>
          ))}
        </div>
        <span className="text-neutral-400">Drag to orbit</span>
      </div>
    </VelocityWidget>
  )
}
