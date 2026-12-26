"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { OrbitControls } from "@react-three/drei"
import { Globe2 } from "lucide-react"
import {
  VelocityWidget,
  Velocity3DCanvas,
  VelocityStudioLights,
  VelocityWidgetBadge,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

interface HubCity {
  name: string
  lat: number
  lon: number
  visitors: number
}

const HUBS: HubCity[] = [
  { name: "Nagpur", lat: 21.14, lon: 79.08, visitors: 428 },
  { name: "Singapore", lat: 1.35, lon: 103.82, visitors: 312 },
  { name: "London", lat: 51.5, lon: -0.12, visitors: 519 },
  { name: "New York", lat: 40.71, lon: -74.0, visitors: 684 },
  { name: "Tokyo", lat: 35.67, lon: 139.65, visitors: 391 },
]

function latLonToVec3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180)
  const theta = (lon + 180) * (Math.PI / 180)
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  )
}

function GlobeScene({ selectedHub }: { selectedHub: number }) {
  const groupRef = React.useRef<THREE.Group>(null)

  const { arcLines, hubPositions } = React.useMemo(() => {
    const r = 1.25
    const positions = HUBS.map((h) => latLonToVec3(h.lat, h.lon, r))
    const lines: THREE.Line[] = []
    for (let i = 0; i < positions.length - 1; i++) {
      const a = positions[0]
      const b = positions[i + 1]
      const mid = a.clone().add(b).multiplyScalar(0.5).normalize().multiplyScalar(r * 1.36)
      const curve = new THREE.QuadraticBezierCurve3(a, mid, b)
      const geom = new THREE.BufferGeometry().setFromPoints(curve.getPoints(32))
      const mat = new THREE.LineBasicMaterial({ color: "#34d399", transparent: true, opacity: 0.85 })
      lines.push(new THREE.Line(geom, mat))
    }
    return { arcLines: lines, hubPositions: positions }
  }, [])

  React.useEffect(() => {
    arcLines.forEach((line, idx) => {
      const mat = line.material as THREE.LineBasicMaterial
      mat.color.set(idx + 1 === selectedHub ? "#38bdf8" : "#34d399")
    })
  }, [arcLines, selectedHub])

  React.useEffect(() => {
    return () => {
      arcLines.forEach((l) => {
        l.geometry.dispose()
        ;(l.material as THREE.Material).dispose()
      })
    }
  }, [arcLines])

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.22
    }
  })

  return (
    <group ref={groupRef}>
      <mesh>
        <sphereGeometry args={[1.23, 32, 32]} />
        <meshStandardMaterial color="#09111e" roughness={0.6} metalness={0.3} />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.255, 24, 24]} />
        <meshBasicMaterial color="#10b981" wireframe transparent opacity={0.18} />
      </mesh>
      {arcLines.map((lineObj, idx) => (
        <primitive key={idx} object={lineObj} />
      ))}
      {hubPositions.map((pos, idx) => (
        <mesh key={HUBS[idx].name} position={pos}>
          <sphereGeometry args={[idx === selectedHub ? 0.065 : 0.042, 12, 12]} />
          <meshBasicMaterial color={idx === selectedHub ? "#38bdf8" : "#34d399"} />
        </mesh>
      ))}
    </group>
  )
}

export interface Interactive3DGlobeProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function Interactive3DGlobe({
  surface = "obsidian",
  className,
}: Interactive3DGlobeProps) {
  const [selectedHub, setSelectedHub] = React.useState(0)
  const totalVisitors = React.useMemo(
    () => HUBS.reduce((sum, h) => sum + h.visitors, 0),
    []
  )
  const active = HUBS[selectedHub]

  return (
    <VelocityWidget
      size="lg"
      surface={surface}
      className={cn("p-4 justify-between overflow-hidden", className)}
    >
      <div className="relative z-10 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-medium text-neutral-400">
          <Globe2 className="size-3.5 text-emerald-400" />
          <span>Global Traffic Mesh</span>
        </div>
        <VelocityWidgetBadge className="text-emerald-400 border-emerald-500/25 bg-emerald-500/10 tabular-nums">
          {totalVisitors.toLocaleString()} live
        </VelocityWidgetBadge>
      </div>

      <div className="relative flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 0.3, 3.6]} fov={40} ariaLabel="Interactive 3D Globe">
          <VelocityStudioLights accentColor="#10b981" />
          <GlobeScene selectedHub={selectedHub} />
          <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={0.65} />
        </Velocity3DCanvas>
      </div>

      <div className="relative z-10 flex items-center justify-between gap-2 pt-1">
        <div className="flex flex-wrap gap-1">
          {HUBS.map((h, i) => (
            <button
              key={h.name}
              type="button"
              onClick={() => setSelectedHub(i)}
              className={cn(
                "rounded-full px-2 py-0.5 text-[10px] font-medium transition-colors",
                i === selectedHub
                  ? "bg-emerald-500/20 text-emerald-400"
                  : "bg-black/[0.05] dark:bg-white/[0.06] text-neutral-400 hover:text-white"
              )}
            >
              {h.name}
            </button>
          ))}
        </div>
        <span className="text-[11px] font-semibold tabular-nums text-sky-400 shrink-0">
          {active.visitors} req/s
        </span>
      </div>
    </VelocityWidget>
  )
}
