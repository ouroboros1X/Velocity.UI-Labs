"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { TrendingUp } from "lucide-react"
import {
  VelocityWidget,
  VelocityWidgetBadge,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

function RibbonWave({ range }: { range: "1M" | "3M" | "1Y" }) {
  const meshRef = React.useRef<THREE.Mesh>(null)
  const amp = range === "1Y" ? 0.34 : range === "3M" ? 0.24 : 0.16

  const geom = React.useMemo(() => new THREE.PlaneGeometry(3.4, 1.1, 36, 8), [])
  React.useEffect(() => () => geom.dispose(), [geom])

  useFrame(({ clock }) => {
    const pos = geom.attributes.position
    const t = clock.elapsedTime * 1.8
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i)
      const y = pos.getY(i)
      const z = Math.sin(x * 2.1 + t) * amp + Math.cos(y * 2.4 + t * 0.6) * 0.08
      pos.setZ(i, z)
    }
    pos.needsUpdate = true
    geom.computeVertexNormals()
  })

  return (
    <group rotation={[-0.7, 0.12, 0]} position={[0, -0.05, 0]}>
      <mesh ref={meshRef} geometry={geom}>
        <meshStandardMaterial
          color="#10b981"
          emissive="#059669"
          emissiveIntensity={0.45}
          roughness={0.25}
          metalness={0.55}
          side={THREE.DoubleSide}
        />
      </mesh>
      <gridHelper args={[4, 14, "#1e293b", "#1e293b"]} position={[0, -0.5, 0]} />
    </group>
  )
}

const MRR_MAP = {
  "1M": { mrr: "$48.9k", delta: "+14.2%" },
  "3M": { mrr: "$142.4k", delta: "+22.8%" },
  "1Y": { mrr: "$586.0k", delta: "+64.5%" },
}

export interface ThreeDWaveRevenueRibbonProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDWaveRevenueRibbon({
  surface = "obsidian",
  className,
}: ThreeDWaveRevenueRibbonProps) {
  const [range, setRange] = React.useState<"1M" | "3M" | "1Y">("1M")
  const info = MRR_MAP[range]

  return (
    <VelocityWidget
      size="md"
      surface={surface}
      className={cn("p-4 justify-between overflow-hidden", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <TrendingUp className="size-3.5 text-emerald-400" />
          <span className="text-sm font-semibold tabular-nums text-neutral-900 dark:text-white">
            {info.mrr}
          </span>
          <VelocityWidgetBadge className="text-emerald-400 border-emerald-500/25 bg-emerald-500/10 tabular-nums">
            {info.delta}
          </VelocityWidgetBadge>
        </div>
        <div className="flex items-center gap-1 rounded-full bg-black/[0.05] dark:bg-white/[0.06] p-0.5 text-[10px]">
          {(["1M", "3M", "1Y"] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRange(r)}
              className={cn(
                "px-2 py-0.5 rounded-full font-medium transition-colors",
                range === r
                  ? "bg-white text-neutral-900 shadow-xs dark:bg-white/15 dark:text-white"
                  : "text-neutral-400"
              )}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 0.7, 2.7]} fov={40} ariaLabel="3D Wave Revenue Ribbon">
          <VelocityStudioLights accentColor="#10b981" />
          <RibbonWave range={range} />
        </Velocity3DCanvas>
      </div>
    </VelocityWidget>
  )
}
