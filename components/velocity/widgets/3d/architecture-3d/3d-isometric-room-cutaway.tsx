"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { Lamp, Monitor, Fan } from "lucide-react"
import {
  VelocityWidget,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

function StudioRoomScene({
  lampOn,
  monitorOn,
  acOn,
}: {
  lampOn: boolean
  monitorOn: boolean
  acOn: boolean
}) {
  const roomRef = React.useRef<THREE.Group>(null)
  const fanRef = React.useRef<THREE.Mesh>(null)

  useFrame(({ clock }, delta) => {
    if (roomRef.current) {
      roomRef.current.rotation.y = -0.65 + Math.sin(clock.elapsedTime * 0.3) * 0.08
    }
    if (fanRef.current && acOn) {
      fanRef.current.rotation.z += delta * 6.5
    }
  })

  return (
    <group ref={roomRef} rotation={[0.42, -0.65, 0]} position={[0, -0.25, 0]}>
      {lampOn && <pointLight position={[-0.65, 0.75, 0.4]} intensity={2.2} color="#fbbf24" />}
      {/* Floor */}
      <mesh position={[0, -0.05, 0]}>
        <boxGeometry args={[2.1, 0.1, 2.1]} />
        <meshStandardMaterial color="#18181b" roughness={0.6} />
      </mesh>
      {/* Back walls */}
      <mesh position={[0, 0.7, -1.0]}>
        <boxGeometry args={[2.1, 1.5, 0.1]} />
        <meshStandardMaterial color="#27272a" roughness={0.7} />
      </mesh>
      <mesh position={[-1.0, 0.7, 0]}>
        <boxGeometry args={[0.1, 1.5, 2.1]} />
        <meshStandardMaterial color="#1f2937" roughness={0.7} />
      </mesh>
      {/* Desk */}
      <mesh position={[0.1, 0.32, -0.45]}>
        <boxGeometry args={[1.45, 0.08, 0.65]} />
        <meshStandardMaterial color="#334155" roughness={0.4} />
      </mesh>
      {/* Monitor */}
      <mesh position={[0.15, 0.68, -0.65]}>
        <boxGeometry args={[0.85, 0.48, 0.05]} />
        <meshStandardMaterial
          color="#020617"
          emissive={monitorOn ? "#38bdf8" : "#000000"}
          emissiveIntensity={monitorOn ? 0.65 : 0}
        />
      </mesh>
      {/* Desk Lamp */}
      <mesh position={[-0.45, 0.62, -0.45]}>
        <coneGeometry args={[0.18, 0.24, 16]} />
        <meshStandardMaterial
          color="#f59e0b"
          emissive={lampOn ? "#fbbf24" : "#000000"}
          emissiveIntensity={lampOn ? 1.0 : 0}
        />
      </mesh>
      {/* AC unit */}
      <mesh ref={fanRef} position={[0.45, 1.18, -0.9]}>
        <boxGeometry args={[0.68, 0.2, 0.16]} />
        <meshStandardMaterial
          color={acOn ? "#34d399" : "#475569"}
          emissive={acOn ? "#10b981" : "#000000"}
          emissiveIntensity={acOn ? 0.45 : 0}
        />
      </mesh>
    </group>
  )
}

export interface ThreeDIsometricRoomCutawayProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDIsometricRoomCutaway({
  surface = "obsidian",
  className,
}: ThreeDIsometricRoomCutawayProps) {
  const [lampOn, setLampOn] = React.useState(true)
  const [monitorOn, setMonitorOn] = React.useState(true)
  const [acOn, setAcOn] = React.useState(false)

  return (
    <VelocityWidget
      size="lg"
      surface={surface}
      className={cn("p-4 justify-between overflow-hidden", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-neutral-400">Studio Cutaway 3D</span>
        <span className="text-[11px] font-mono text-emerald-400">
          {[lampOn, monitorOn, acOn].filter(Boolean).length} active
        </span>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 1.4, 3.6]} fov={38} ariaLabel="3D Isometric Room Cutaway">
          <VelocityStudioLights intensity={0.75} accentColor="#fbbf24" />
          <StudioRoomScene lampOn={lampOn} monitorOn={monitorOn} acOn={acOn} />
        </Velocity3DCanvas>
      </div>

      <div className="grid grid-cols-3 gap-1.5">
        <button
          type="button"
          onClick={() => setLampOn((v) => !v)}
          className={cn(
            "flex items-center justify-center gap-1 rounded-xl border py-1.5 text-[10px] font-medium transition-colors",
            lampOn
              ? "border-amber-500/40 bg-amber-500/15 text-amber-400"
              : "border-black/[0.08] dark:border-white/10 text-neutral-400"
          )}
        >
          <Lamp className="size-3" />
          Lamp
        </button>
        <button
          type="button"
          onClick={() => setMonitorOn((v) => !v)}
          className={cn(
            "flex items-center justify-center gap-1 rounded-xl border py-1.5 text-[10px] font-medium transition-colors",
            monitorOn
              ? "border-sky-500/40 bg-sky-500/15 text-sky-400"
              : "border-black/[0.08] dark:border-white/10 text-neutral-400"
          )}
        >
          <Monitor className="size-3" />
          Display
        </button>
        <button
          type="button"
          onClick={() => setAcOn((v) => !v)}
          className={cn(
            "flex items-center justify-center gap-1 rounded-xl border py-1.5 text-[10px] font-medium transition-colors",
            acOn
              ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-400"
              : "border-black/[0.08] dark:border-white/10 text-neutral-400"
          )}
        >
          <Fan className="size-3" />
          AC
        </button>
      </div>
    </VelocityWidget>
  )
}
