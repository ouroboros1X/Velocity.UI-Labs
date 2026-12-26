"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { Sparkles } from "lucide-react"
import {
  VelocityWidget,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

function ChromeBlobScene({ pointer }: { pointer: { x: number; y: number } }) {
  const ref = React.useRef<THREE.Mesh>(null)
  const geom = React.useMemo(() => new THREE.IcosahedronGeometry(0.9, 4), [])
  const basePos = React.useMemo(
    () => Float32Array.from(geom.attributes.position.array),
    [geom]
  )

  React.useEffect(() => () => geom.dispose(), [geom])

  useFrame(({ clock }) => {
    const pos = geom.attributes.position
    const t = clock.elapsedTime * 1.4
    const influence = 0.14 + (Math.abs(pointer.x) + Math.abs(pointer.y)) * 0.08
    for (let i = 0; i < pos.count; i++) {
      const ix = i * 3
      const bx = basePos[ix]
      const by = basePos[ix + 1]
      const bz = basePos[ix + 2]
      const disp =
        1 +
        influence *
          Math.sin(bx * 3.1 + t + pointer.x * 2) *
          Math.cos(by * 3.1 - t + pointer.y * 2)
      pos.setXYZ(i, bx * disp, by * disp, bz * disp)
    }
    pos.needsUpdate = true
    geom.computeVertexNormals()
    if (ref.current) {
      ref.current.rotation.y += 0.008
    }
  })

  return (
    <mesh ref={ref} geometry={geom}>
      <meshStandardMaterial color="#e2e8f0" metalness={0.96} roughness={0.08} />
    </mesh>
  )
}

export interface ThreeDLiquidMetalBlobProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDLiquidMetalBlob({
  surface = "obsidian",
  className,
}: ThreeDLiquidMetalBlobProps) {
  const [pointer, setPointer] = React.useState({ x: 0, y: 0 })

  return (
    <VelocityWidget
      size="sm"
      surface={surface}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        setPointer({
          x: ((e.clientX - r.left) / r.width) * 2 - 1,
          y: ((e.clientY - r.top) / r.height) * 2 - 1,
        })
      }}
      onPointerLeave={() => setPointer({ x: 0, y: 0 })}
      className={cn("p-3.5 justify-between overflow-hidden", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Sparkles className="size-3.5 text-slate-300" />
          <span className="text-[11px] font-medium text-neutral-400">Liquid Chrome</span>
        </div>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 0, 2.75]} fov={42} ariaLabel="3D Liquid Metal Blob">
          <VelocityStudioLights intensity={1.35} accentColor="#38bdf8" />
          <ChromeBlobScene pointer={pointer} />
        </Velocity3DCanvas>
      </div>

      <div className="text-[10px] text-neutral-400 text-center">Hover to ripple mercury</div>
    </VelocityWidget>
  )
}
