"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { Gift, Check } from "lucide-react"
import {
  VelocityWidget,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

function PrismCardScene({ tilt, redeemed }: { tilt: { x: number; y: number }; redeemed: boolean }) {
  const ref = React.useRef<THREE.Group>(null)
  useFrame(({ clock }, delta) => {
    if (!ref.current) return
    ref.current.rotation.y = THREE.MathUtils.lerp(
      ref.current.rotation.y,
      tilt.x * 0.4 + Math.sin(clock.elapsedTime * 0.7) * 0.14,
      delta * 7
    )
    ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, -tilt.y * 0.25, delta * 7)
  })

  return (
    <group ref={ref}>
      <mesh>
        <boxGeometry args={[2.3, 1.4, 0.08]} />
        <meshStandardMaterial
          color={redeemed ? "#10b981" : "#6366f1"}
          emissive={redeemed ? "#059669" : "#4f46e5"}
          emissiveIntensity={0.45}
          metalness={0.8}
          roughness={0.18}
          transparent
          opacity={0.88}
        />
      </mesh>
      <mesh position={[0, 0, 0.05]}>
        <torusGeometry args={[0.38, 0.04, 14, 32]} />
        <meshStandardMaterial color="#f8fafc" metalness={0.95} roughness={0.1} />
      </mesh>
    </group>
  )
}

export interface ThreeDGiftCardPrismProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDGiftCardPrism({
  surface = "obsidian",
  className,
}: ThreeDGiftCardPrismProps) {
  const [tilt, setTilt] = React.useState({ x: 0, y: 0 })
  const [redeemed, setRedeemed] = React.useState(false)

  return (
    <VelocityWidget
      size="md"
      surface={surface}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        setTilt({
          x: ((e.clientX - r.left) / r.width) * 2 - 1,
          y: ((e.clientY - r.top) / r.height) * 2 - 1,
        })
      }}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
      className={cn("p-4 justify-between overflow-hidden", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-medium text-neutral-400">
          <Gift className="size-3.5 text-indigo-400" />
          <span>$100 Velocity Credit</span>
        </div>
        <button
          type="button"
          onClick={() => setRedeemed((r) => !r)}
          className={cn(
            "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold transition-colors",
            redeemed
              ? "bg-emerald-500/20 text-emerald-400"
              : "bg-indigo-500 text-white hover:bg-indigo-600"
          )}
        >
          {redeemed ? (
            <>
              <Check className="size-3" />
              Redeemed
            </>
          ) : (
            "Redeem"
          )}
        </button>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 0, 2.75]} fov={40} ariaLabel="3D Gift Card Prism">
          <VelocityStudioLights accentColor={redeemed ? "#10b981" : "#6366f1"} />
          <PrismCardScene tilt={tilt} redeemed={redeemed} />
        </Velocity3DCanvas>
      </div>
    </VelocityWidget>
  )
}
