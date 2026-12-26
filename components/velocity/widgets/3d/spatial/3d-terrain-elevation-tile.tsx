"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { Mountain } from "lucide-react"
import {
  VelocityWidget,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

function TerrainMesh({ tiltX, tiltY }: { tiltX: number; tiltY: number }) {
  const meshRef = React.useRef<THREE.Mesh>(null)

  const geometry = React.useMemo(() => {
    const geom = new THREE.PlaneGeometry(3.2, 2.2, 28, 20)
    const pos = geom.attributes.position
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i)
      const y = pos.getY(i)
      const z =
        Math.sin(x * 2.2) * Math.cos(y * 2.1) * 0.38 +
        Math.sin((x + y) * 3.5) * 0.14
      pos.setZ(i, z)
    }
    geom.computeVertexNormals()
    return geom
  }, [])

  React.useEffect(() => () => geometry.dispose(), [geometry])

  useFrame(({ clock }, delta) => {
    if (meshRef.current) {
      const tx = -0.82 + tiltY * 0.25
      const tz = Math.sin(clock.elapsedTime * 0.3) * 0.08 + tiltX * 0.3
      meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, tx, delta * 6)
      meshRef.current.rotation.z = THREE.MathUtils.lerp(meshRef.current.rotation.z, tz, delta * 6)
    }
  })

  return (
    <mesh ref={meshRef} geometry={geometry} rotation={[-0.82, 0, 0]} position={[0, -0.1, 0]}>
      <meshStandardMaterial
        color="#10b981"
        wireframe
        roughness={0.4}
        metalness={0.5}
      />
    </mesh>
  )
}

export interface ThreeDTerrainElevationTileProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDTerrainElevationTile({
  surface = "obsidian",
  className,
}: ThreeDTerrainElevationTileProps) {
  const [tilt, setTilt] = React.useState({ x: 0, y: 0 })

  return (
    <VelocityWidget
      size="md"
      surface={surface}
      className={cn("p-4 justify-between overflow-hidden", className)}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        const x = ((e.clientX - r.left) / r.width) * 2 - 1
        const y = ((e.clientY - r.top) / r.height) * 2 - 1
        setTilt({ x, y })
      }}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-medium text-neutral-400">
          <Mountain className="size-3.5 text-emerald-400" />
          <span>Topo Elevation</span>
        </div>
        <span className="text-[11px] font-mono tabular-nums text-emerald-400">
          310m ASL
        </span>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 0.75, 2.8]} fov={42} ariaLabel="3D Terrain Elevation Tile">
          <VelocityStudioLights accentColor="#10b981" />
          <TerrainMesh tiltX={tilt.x} tiltY={tilt.y} />
        </Velocity3DCanvas>
      </div>

      <div className="flex items-center justify-between text-[10px] font-mono tabular-nums text-neutral-400">
        <span>21.1458° N, 79.0882° E</span>
        <span>Peak Δ +142m</span>
      </div>
    </VelocityWidget>
  )
}
