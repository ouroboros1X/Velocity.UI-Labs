"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { OrbitControls } from "@react-three/drei"
import { Box } from "lucide-react"
import {
  VelocityWidget,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

const NEON = ["#10b981", "#38bdf8", "#a855f7", "#f59e0b", "#f43f5e", "#e2e8f0"]

function RubiksCluster({ scrambled }: { scrambled: boolean }) {
  const topLayerRef = React.useRef<THREE.Group>(null)
  const rootRef = React.useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    if (rootRef.current) rootRef.current.rotation.y += delta * 0.28
    if (topLayerRef.current) {
      const target = scrambled ? Math.PI / 2 : 0
      topLayerRef.current.rotation.y = THREE.MathUtils.lerp(
        topLayerRef.current.rotation.y,
        target,
        delta * 6
      )
    }
  })

  const coords = [-0.42, 0, 0.42]

  return (
    <group ref={rootRef} rotation={[0.4, 0.4, 0]}>
      <group ref={topLayerRef}>
        {coords.map((x) =>
          coords.map((z) => (
            <mesh key={`t-${x}-${z}`} position={[x, 0.42, z]}>
              <boxGeometry args={[0.37, 0.37, 0.37]} />
              <meshStandardMaterial
                color="#18181b"
                emissive={NEON[Math.abs(Math.round((x + z) * 5)) % NEON.length]}
                emissiveIntensity={0.45}
                roughness={0.2}
                metalness={0.6}
              />
            </mesh>
          ))
        )}
      </group>
      {[0, -0.42].map((y, yi) =>
        coords.map((x) =>
          coords.map((z) => (
            <mesh key={`b-${yi}-${x}-${z}`} position={[x, y, z]}>
              <boxGeometry args={[0.37, 0.37, 0.37]} />
              <meshStandardMaterial
                color="#09090b"
                emissive={NEON[(yi + Math.abs(Math.round(x * 3))) % NEON.length]}
                emissiveIntensity={0.22}
                roughness={0.28}
                metalness={0.65}
              />
            </mesh>
          ))
        )
      )}
    </group>
  )
}

export interface ThreeDRubiksMiniCubeProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDRubiksMiniCube({
  surface = "obsidian",
  className,
}: ThreeDRubiksMiniCubeProps) {
  const [scrambled, setScrambled] = React.useState(false)

  return (
    <VelocityWidget
      size="sm"
      surface={surface}
      className={cn("p-3.5 justify-between overflow-hidden", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Box className="size-3.5 text-violet-400" />
          <span className="text-[11px] font-medium text-neutral-400">3×3 Cube</span>
        </div>
        <button
          type="button"
          onClick={() => setScrambled((s) => !s)}
          className="rounded-md bg-violet-500/20 px-1.5 py-0.5 text-[10px] font-semibold text-violet-400"
        >
          {scrambled ? "Reset" : "Scramble"}
        </button>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 0.25, 2.75]} fov={40} ariaLabel="3D Rubiks Mini Cube">
          <VelocityStudioLights accentColor="#a855f7" />
          <RubiksCluster scrambled={scrambled} />
          <OrbitControls enableZoom={false} enablePan={false} />
        </Velocity3DCanvas>
      </div>
    </VelocityWidget>
  )
}
