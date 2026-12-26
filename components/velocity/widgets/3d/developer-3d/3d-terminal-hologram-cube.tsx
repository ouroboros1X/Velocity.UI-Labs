"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { Terminal } from "lucide-react"
import {
  VelocityWidget,
  VelocityWidgetBadge,
  Velocity3DCanvas,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

function HoloCubeScene({ ok }: { ok: boolean }) {
  const outer = React.useRef<THREE.Mesh>(null)
  const inner = React.useRef<THREE.Mesh>(null)
  const color = ok ? "#10b981" : "#f59e0b"

  useFrame((_, delta) => {
    if (outer.current) {
      outer.current.rotation.x += delta * 0.4
      outer.current.rotation.y += delta * 0.7
    }
    if (inner.current) {
      inner.current.rotation.y -= delta * 1.1
    }
  })

  return (
    <group>
      <mesh ref={outer}>
        <boxGeometry args={[1.15, 1.15, 1.15]} />
        <meshBasicMaterial color={color} wireframe />
      </mesh>
      <mesh ref={inner}>
        <octahedronGeometry args={[0.48, 0]} />
        <meshBasicMaterial color={color} wireframe />
      </mesh>
    </group>
  )
}

export interface ThreeDTerminalHologramCubeProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDTerminalHologramCube({
  surface = "obsidian",
  className,
}: ThreeDTerminalHologramCubeProps) {
  const [ok, setOk] = React.useState(true)

  return (
    <VelocityWidget
      size="sm"
      surface={surface}
      onClick={() => setOk((v) => !v)}
      className={cn("p-3.5 justify-between overflow-hidden cursor-pointer", className)}
    >
      <div className="flex items-center justify-between gap-1">
        <div className="flex items-center gap-1.5">
          <Terminal className="size-3.5 text-emerald-400" />
          <span className="text-[11px] font-medium text-neutral-400">CI Cube</span>
        </div>
        <VelocityWidgetBadge className={ok ? "text-emerald-400 border-emerald-500/25 bg-emerald-500/10" : "text-amber-400 border-amber-500/25 bg-amber-500/10"}>
          {ok ? "BUILD PASS" : "REBUILDING"}
        </VelocityWidgetBadge>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 0, 2.75]} fov={42} ariaLabel="3D Terminal Hologram Cube">
          <HoloCubeScene ok={ok} />
        </Velocity3DCanvas>
      </div>

      <div className="text-[10px] font-mono text-neutral-400 text-center">
        {ok ? "0 ERR · 0 WARN" : "Running tsc..."}
      </div>
    </VelocityWidget>
  )
}
