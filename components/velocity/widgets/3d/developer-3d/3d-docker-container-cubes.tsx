"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { Container } from "lucide-react"
import {
  VelocityWidget,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

const PODS = ["api", "auth", "db", "redis", "worker", "edge"]

function PodCube({
  idx,
  restarting,
  onRestart,
}: {
  idx: number
  restarting: boolean
  onRestart: () => void
}) {
  const ref = React.useRef<THREE.Mesh>(null)
  const col = (idx % 3) - 1
  const row = Math.floor(idx / 3) - 0.5

  useFrame(({ clock }, delta) => {
    if (!ref.current) return
    const bob = Math.sin(clock.elapsedTime * 2 + idx) * 0.06
    ref.current.position.y = bob
    if (restarting) {
      ref.current.rotation.y += delta * 9
    } else {
      ref.current.rotation.y = THREE.MathUtils.lerp(ref.current.rotation.y, 0.35, delta * 5)
    }
  })

  return (
    <mesh
      ref={ref}
      position={[col * 0.85, 0, row * 0.85]}
      onClick={(e) => {
        e.stopPropagation()
        onRestart()
      }}
    >
      <boxGeometry args={[0.52, 0.52, 0.52]} />
      <meshStandardMaterial
        color={restarting ? "#f59e0b" : "#0ea5e9"}
        emissive={restarting ? "#d97706" : "#0369a1"}
        emissiveIntensity={0.45}
        metalness={0.55}
        roughness={0.25}
      />
    </mesh>
  )
}

export interface ThreeDDockerContainerCubesProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDDockerContainerCubes({
  surface = "obsidian",
  className,
}: ThreeDDockerContainerCubesProps) {
  const [restartingIdx, setRestartingIdx] = React.useState<number | null>(null)

  const triggerRestart = (idx: number) => {
    setRestartingIdx(idx)
    window.setTimeout(() => setRestartingIdx(null), 900)
  }

  return (
    <VelocityWidget
      size="md"
      surface={surface}
      className={cn("p-4 justify-between overflow-hidden", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-medium text-neutral-400">
          <Container className="size-3.5 text-sky-400" />
          <span>6 Container Pods</span>
        </div>
        <span className="text-[10px] font-mono text-emerald-400">
          {restartingIdx !== null ? `Restarting ${PODS[restartingIdx]}...` : "Click pod to restart"}
        </span>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 1.45, 2.55]} fov={40} ariaLabel="3D Docker Container Cubes">
          <VelocityStudioLights accentColor="#38bdf8" />
          {PODS.map((p, idx) => (
            <PodCube
              key={p}
              idx={idx}
              restarting={restartingIdx === idx}
              onRestart={() => triggerRestart(idx)}
            />
          ))}
        </Velocity3DCanvas>
      </div>
    </VelocityWidget>
  )
}
