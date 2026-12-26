"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { Coins } from "lucide-react"
import {
  VelocityWidget,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

function CoinScene({ flipped }: { flipped: boolean }) {
  const coinRef = React.useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    if (!coinRef.current) return
    const targetRot = flipped ? Math.PI : 0
    coinRef.current.rotation.y += delta * 1.15
    coinRef.current.rotation.x = THREE.MathUtils.lerp(
      coinRef.current.rotation.x,
      flipped ? 0.32 : 0.12,
      delta * 8
    )
    void targetRot
  })

  return (
    <group ref={coinRef}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.92, 0.92, 0.14, 48]} />
        <meshStandardMaterial color="#f59e0b" metalness={0.88} roughness={0.18} />
      </mesh>
      <mesh rotation={[0, 0, 0]} position={[0, 0, 0.08]}>
        <torusGeometry args={[0.68, 0.04, 16, 48]} />
        <meshStandardMaterial color="#fde68a" metalness={0.95} roughness={0.12} />
      </mesh>
      <mesh position={[0, 0, -0.08]}>
        <torusGeometry args={[0.68, 0.04, 16, 48]} />
        <meshStandardMaterial color="#fde68a" metalness={0.95} roughness={0.12} />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <octahedronGeometry args={[0.34, 0]} />
        <meshStandardMaterial color="#fef3c7" metalness={0.9} roughness={0.1} />
      </mesh>
    </group>
  )
}

export interface ThreeDCryptoCoinVaultProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDCryptoCoinVault({
  surface = "obsidian",
  className,
}: ThreeDCryptoCoinVaultProps) {
  const [flipped, setFlipped] = React.useState(false)

  return (
    <VelocityWidget
      size="sm"
      surface={surface}
      onClick={() => setFlipped((f) => !f)}
      className={cn("p-3.5 justify-between overflow-hidden cursor-pointer", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Coins className="size-3.5 text-amber-400" />
          <span className="text-[11px] font-medium text-neutral-400">BTC Vault</span>
        </div>
        <span className="text-[10px] font-semibold tabular-nums text-emerald-400">
          +4.2%
        </span>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 0, 2.75]} fov={40} ariaLabel="3D Crypto Coin Vault">
          <VelocityStudioLights accentColor="#f59e0b" />
          <CoinScene flipped={flipped} />
        </Velocity3DCanvas>
      </div>

      <div className="flex items-baseline justify-between tabular-nums">
        <span className="text-sm font-semibold text-neutral-900 dark:text-white">
          {flipped ? "+4.20% 24h" : "$94,210"}
        </span>
        <span className="text-[10px] text-neutral-400">Click flip</span>
      </div>
    </VelocityWidget>
  )
}
