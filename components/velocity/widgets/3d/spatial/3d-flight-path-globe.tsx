"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { Plane } from "lucide-react"
import {
  VelocityWidget,
  VelocityWidgetBadge,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

function FlightArcScene({ speed }: { speed: number }) {
  const planeRef = React.useRef<THREE.Mesh>(null)
  const globeRef = React.useRef<THREE.Group>(null)

  const { curve, lineObj } = React.useMemo(() => {
    const start = new THREE.Vector3(-0.95, 0.35, 0.72)
    const mid = new THREE.Vector3(0.0, 1.38, 0.92)
    const end = new THREE.Vector3(0.95, 0.45, 0.62)
    const c = new THREE.QuadraticBezierCurve3(start, mid, end)
    const g = new THREE.BufferGeometry().setFromPoints(c.getPoints(48))
    const m = new THREE.LineBasicMaterial({ color: "#38bdf8" })
    return { curve: c, lineObj: new THREE.Line(g, m) }
  }, [])

  React.useEffect(() => {
    return () => {
      lineObj.geometry.dispose()
      ;(lineObj.material as THREE.Material).dispose()
    }
  }, [lineObj])

  useFrame(({ clock }) => {
    const t = (clock.elapsedTime * 0.22 * speed) % 1
    if (planeRef.current) {
      planeRef.current.position.copy(curve.getPoint(t))
      const tangent = curve.getTangent(t)
      planeRef.current.lookAt(planeRef.current.position.clone().add(tangent))
    }
    if (globeRef.current) {
      globeRef.current.rotation.y = Math.sin(clock.elapsedTime * 0.25) * 0.15
    }
  })

  return (
    <group ref={globeRef} position={[0, -0.35, 0]}>
      <mesh>
        <sphereGeometry args={[1.15, 28, 28]} />
        <meshStandardMaterial color="#0b1526" roughness={0.55} metalness={0.35} />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.165, 20, 20]} />
        <meshBasicMaterial color="#38bdf8" wireframe transparent opacity={0.16} />
      </mesh>
      <primitive object={lineObj} />
      <mesh ref={planeRef}>
        <coneGeometry args={[0.075, 0.22, 6]} />
        <meshStandardMaterial color="#34d399" emissive="#10b981" emissiveIntensity={0.6} />
      </mesh>
    </group>
  )
}

export interface ThreeDFlightPathGlobeProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDFlightPathGlobe({
  surface = "obsidian",
  className,
}: ThreeDFlightPathGlobeProps) {
  const [fast, setFast] = React.useState(false)

  return (
    <VelocityWidget
      size="md"
      surface={surface}
      className={cn("p-4 justify-between overflow-hidden", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-medium text-neutral-400">
          <Plane className="size-3.5 text-sky-400" />
          <span>NAG → DEL · VLO-204</span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setFast((f) => !f)}
            className="rounded-md bg-black/[0.06] dark:bg-white/10 px-2 py-0.5 text-[10px] font-medium text-neutral-300"
          >
            {fast ? "2× Sim" : "1× Live"}
          </button>
          <VelocityWidgetBadge className="text-emerald-400 border-emerald-500/25 bg-emerald-500/10">
            On Time
          </VelocityWidgetBadge>
        </div>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 0.55, 2.9]} fov={40} ariaLabel="3D Flight Path Globe">
          <VelocityStudioLights accentColor="#38bdf8" />
          <FlightArcScene speed={fast ? 2.5 : 1} />
        </Velocity3DCanvas>
      </div>

      <div className="flex items-center justify-between text-[11px] tabular-nums text-neutral-400">
        <span>Alt 36,000 ft · 842 km/h</span>
        <span className="text-sky-400 font-medium">ETA 42 min</span>
      </div>
    </VelocityWidget>
  )
}
