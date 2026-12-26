"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { Send } from "lucide-react"
import {
  VelocityWidget,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

function PaperPlaneScene({ rolls }: { rolls: number }) {
  const ref = React.useRef<THREE.Group>(null)

  const wingGeom = React.useMemo(() => {
    const geom = new THREE.BufferGeometry()
    const vertices = new Float32Array([
      0, 0, -0.95, -0.68, 0.14, 0.65, 0, -0.08, 0.45,
      0, 0, -0.95, 0, -0.08, 0.45, 0.68, 0.14, 0.65,
      0, 0, -0.95, 0, -0.26, 0.55, 0, -0.08, 0.45,
    ])
    geom.setAttribute("position", new THREE.BufferAttribute(vertices, 3))
    geom.computeVertexNormals()
    return geom
  }, [])
  React.useEffect(() => () => wingGeom.dispose(), [wingGeom])

  useFrame(({ clock }, delta) => {
    if (!ref.current) return
    const t = clock.elapsedTime * 1.4
    ref.current.position.x = Math.sin(t) * 0.42
    ref.current.position.y = Math.sin(t * 2) * 0.16
    ref.current.rotation.z = THREE.MathUtils.lerp(
      ref.current.rotation.z,
      -Math.cos(t) * 0.35 + rolls * Math.PI * 2,
      Math.min(1, delta * 8)
    )
    ref.current.rotation.x = Math.sin(t * 2) * 0.15
  })

  return (
    <group ref={ref} rotation={[0.15, -0.45, 0]}>
      <mesh geometry={wingGeom}>
        <meshStandardMaterial color="#f8fafc" roughness={0.35} side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}

export interface ThreeDOrigamiPaperPlaneProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDOrigamiPaperPlane({
  surface = "obsidian",
  className,
}: ThreeDOrigamiPaperPlaneProps) {
  const [rolls, setRolls] = React.useState(0)

  return (
    <VelocityWidget
      size="sm"
      surface={surface}
      onClick={() => setRolls((r) => r + 1)}
      className={cn("p-3.5 justify-between overflow-hidden cursor-pointer", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Send className="size-3.5 text-sky-400" />
          <span className="text-[11px] font-medium text-neutral-400">Aero Glider</span>
        </div>
        <span className="text-[10px] text-sky-400">Tap roll</span>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 0.25, 2.55]} fov={42} ariaLabel="3D Origami Paper Plane">
          <VelocityStudioLights accentColor="#38bdf8" />
          <PaperPlaneScene rolls={rolls} />
        </Velocity3DCanvas>
      </div>
    </VelocityWidget>
  )
}
