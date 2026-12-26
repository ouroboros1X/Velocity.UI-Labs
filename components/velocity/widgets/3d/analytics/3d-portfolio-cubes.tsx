"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { Boxes } from "lucide-react"
import {
  VelocityWidget,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

const ASSETS = [
  { ticker: "NVDA", delta: 4.8 },
  { ticker: "BTC", delta: 3.4 },
  { ticker: "AAPL", delta: 1.9 },
  { ticker: "MSFT", delta: 2.3 },
  { ticker: "ETH", delta: -1.4 },
  { ticker: "SOL", delta: 6.2 },
  { ticker: "TSLA", delta: -2.6 },
  { ticker: "AMZN", delta: 1.1 },
  { ticker: "VLOC", delta: 5.7 },
]

function AssetCube({
  idx,
  asset,
  selected,
  onSelect,
}: {
  idx: number
  asset: (typeof ASSETS)[number]
  selected: boolean
  onSelect: () => void
}) {
  const ref = React.useRef<THREE.Mesh>(null)
  const col = (idx % 3) - 1
  const row = Math.floor(idx / 3) - 1
  const positive = asset.delta >= 0
  const baseY = positive ? 0.25 : -0.15

  useFrame(({ clock }, delta) => {
    if (!ref.current) return
    const bob = Math.sin(clock.elapsedTime * 1.8 + idx) * 0.08
    const targetY = baseY + (selected ? 0.28 : 0) + bob
    ref.current.position.y = THREE.MathUtils.lerp(ref.current.position.y, targetY, delta * 8)
    ref.current.rotation.y += delta * (selected ? 1.2 : 0.35)
  })

  return (
    <mesh
      ref={ref}
      position={[col * 0.9, baseY, row * 0.9]}
      onClick={(e) => {
        e.stopPropagation()
        onSelect()
      }}
    >
      <boxGeometry args={[0.52, 0.52 + Math.abs(asset.delta) * 0.06, 0.52]} />
      <meshStandardMaterial
        color={positive ? "#10b981" : "#f43f5e"}
        emissive={positive ? "#059669" : "#e11d48"}
        emissiveIntensity={selected ? 0.65 : 0.25}
        roughness={0.22}
        metalness={0.5}
      />
    </mesh>
  )
}

export interface ThreeDPortfolioCubesProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDPortfolioCubes({
  surface = "obsidian",
  className,
}: ThreeDPortfolioCubesProps) {
  const [selected, setSelected] = React.useState(0)
  const asset = ASSETS[selected]

  return (
    <VelocityWidget
      size="lg"
      surface={surface}
      className={cn("p-4 justify-between overflow-hidden", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-medium text-neutral-400">
          <Boxes className="size-3.5 text-emerald-400" />
          <span>Portfolio 3×3 Cubes</span>
        </div>
        <span
          className={cn(
            "text-xs font-semibold tabular-nums",
            asset.delta >= 0 ? "text-emerald-400" : "text-rose-400"
          )}
        >
          {asset.ticker} {asset.delta >= 0 ? "+" : ""}
          {asset.delta}%
        </span>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 1.8, 3.1]} fov={40} ariaLabel="3D Portfolio Cubes">
          <VelocityStudioLights accentColor={asset.delta >= 0 ? "#10b981" : "#f43f5e"} />
          <group rotation={[0.25, 0.5, 0]}>
            {ASSETS.map((a, idx) => (
              <AssetCube
                key={a.ticker}
                idx={idx}
                asset={a}
                selected={selected === idx}
                onSelect={() => setSelected(idx)}
              />
            ))}
          </group>
        </Velocity3DCanvas>
      </div>

      <div className="flex flex-wrap gap-1">
        {ASSETS.map((a, i) => (
          <button
            key={a.ticker}
            type="button"
            onClick={() => setSelected(i)}
            className={cn(
              "rounded-md px-1.5 py-0.5 text-[10px] font-mono font-medium transition-colors",
              selected === i
                ? "bg-white/15 text-neutral-900 dark:text-white"
                : "text-neutral-400 hover:text-white"
            )}
          >
            {a.ticker}
          </button>
        ))}
      </div>
    </VelocityWidget>
  )
}
