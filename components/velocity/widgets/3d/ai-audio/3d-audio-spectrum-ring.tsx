"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { AudioLines, Play, Pause } from "lucide-react"
import {
  VelocityWidget,
  VelocityWidgetAction,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

function SpectrumBars({ playing }: { playing: boolean }) {
  const groupRef = React.useRef<THREE.Group>(null)
  const barsRef = React.useRef<(THREE.Mesh | null)[]>([])
  const count = 32

  useFrame(({ clock }, delta) => {
    if (groupRef.current && playing) {
      groupRef.current.rotation.y += delta * 0.35
    }
    const t = clock.elapsedTime * 5.2
    for (let i = 0; i < count; i++) {
      const m = barsRef.current[i]
      if (!m) continue
      const target = playing
        ? 0.28 + Math.abs(Math.sin(t + i * 0.45) * Math.cos(t * 0.4 + i * 0.2)) * 0.95
        : 0.2
      m.scale.y = THREE.MathUtils.lerp(m.scale.y, target, Math.min(1, delta * 12))
      m.position.y = m.scale.y * 0.25 - 0.15
    }
  })

  return (
    <group ref={groupRef} rotation={[0.45, 0, 0]}>
      {Array.from({ length: count }).map((_, i) => {
        const angle = (i / count) * Math.PI * 2
        const r = 1.05
        return (
          <mesh
            key={i}
            ref={(el) => {
              barsRef.current[i] = el
            }}
            position={[Math.cos(angle) * r, 0, Math.sin(angle) * r]}
          >
            <boxGeometry args={[0.09, 0.55, 0.09]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? "#10b981" : "#38bdf8"}
              emissive={i % 2 === 0 ? "#059669" : "#0284c7"}
              emissiveIntensity={0.4}
              roughness={0.25}
            />
          </mesh>
        )
      })}
    </group>
  )
}

export interface ThreeDAudioSpectrumRingProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDAudioSpectrumRing({
  surface = "obsidian",
  className,
}: ThreeDAudioSpectrumRingProps) {
  const [playing, setPlaying] = React.useState(true)

  return (
    <VelocityWidget
      size="md"
      surface={surface}
      className={cn("p-4 justify-between overflow-hidden", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-medium text-neutral-400">
          <AudioLines className="size-3.5 text-emerald-400" />
          <span>32-Band Audio Ring</span>
        </div>
        <VelocityWidgetAction
          aria-label={playing ? "Pause spectrum" : "Play spectrum"}
          className="size-6"
          onClick={() => setPlaying((p) => !p)}
        >
          {playing ? <Pause className="size-3" /> : <Play className="size-3" />}
        </VelocityWidgetAction>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 1.1, 2.7]} fov={40} ariaLabel="3D Audio Spectrum Ring">
          <VelocityStudioLights accentColor="#10b981" />
          <SpectrumBars playing={playing} />
        </Velocity3DCanvas>
      </div>
    </VelocityWidget>
  )
}
