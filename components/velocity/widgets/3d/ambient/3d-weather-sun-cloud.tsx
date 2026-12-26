"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { Sun, CloudRain, Moon } from "lucide-react"
import {
  VelocityWidget,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

type SkyMode = "Sunny" | "Rain" | "Night Moon"

function WeatherScene({ mode }: { mode: SkyMode }) {
  const sunRef = React.useRef<THREE.Mesh>(null)
  const cloudRef = React.useRef<THREE.Group>(null)
  const dropsRef = React.useRef<THREE.Group>(null)

  useFrame(({ clock }, delta) => {
    if (sunRef.current) sunRef.current.rotation.y += delta * 0.6
    if (cloudRef.current) {
      cloudRef.current.position.x = Math.sin(clock.elapsedTime * 0.8) * 0.14
    }
    if (dropsRef.current && mode === "Rain") {
      dropsRef.current.children.forEach((child, idx) => {
        child.position.y -= delta * 1.9
        if (child.position.y < -0.95) child.position.y = 0.05 - (idx % 2) * 0.1
      })
    }
  })

  return (
    <group>
      <mesh ref={sunRef} position={mode === "Sunny" ? [0.25, 0.25, -0.2] : [0.35, 0.35, -0.35]}>
        <sphereGeometry args={[mode === "Night Moon" ? 0.38 : 0.45, 24, 24]} />
        <meshStandardMaterial
          color={mode === "Night Moon" ? "#e2e8f0" : "#fbbf24"}
          emissive={mode === "Night Moon" ? "#64748b" : "#f59e0b"}
          emissiveIntensity={mode === "Rain" ? 0.15 : 0.75}
          roughness={0.3}
        />
      </mesh>
      <group ref={cloudRef} position={[-0.1, -0.05, 0.2]}>
        <mesh position={[-0.3, -0.05, 0]}>
          <sphereGeometry args={[0.3, 18, 18]} />
          <meshStandardMaterial color={mode === "Rain" ? "#64748b" : "#f1f5f9"} roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.08, 0]}>
          <sphereGeometry args={[0.38, 18, 18]} />
          <meshStandardMaterial color={mode === "Rain" ? "#94a3b8" : "#ffffff"} roughness={0.6} />
        </mesh>
        <mesh position={[0.32, -0.04, 0]}>
          <sphereGeometry args={[0.28, 18, 18]} />
          <meshStandardMaterial color={mode === "Rain" ? "#64748b" : "#f1f5f9"} roughness={0.6} />
        </mesh>
      </group>
      {mode === "Rain" && (
        <group ref={dropsRef}>
          {[-0.35, -0.1, 0.15, 0.38].map((x, idx) => (
            <mesh key={idx} position={[x, -0.35 - idx * 0.12, 0.25]}>
              <cylinderGeometry args={[0.02, 0.02, 0.16, 6]} />
              <meshBasicMaterial color="#38bdf8" />
            </mesh>
          ))}
        </group>
      )}
    </group>
  )
}

const TEMP_BY_MODE: Record<SkyMode, string> = {
  Sunny: "24°C",
  Rain: "19°C",
  "Night Moon": "15°C",
}

export interface ThreeDWeatherSunCloudProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDWeatherSunCloud({
  surface = "obsidian",
  className,
}: ThreeDWeatherSunCloudProps) {
  const [mode, setMode] = React.useState<SkyMode>("Sunny")
  const modes: SkyMode[] = ["Sunny", "Rain", "Night Moon"]

  return (
    <VelocityWidget
      size="sm"
      surface={surface}
      className={cn("p-3.5 justify-between overflow-hidden", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-base font-semibold tabular-nums text-neutral-900 dark:text-white">
          {TEMP_BY_MODE[mode]}
        </span>
        <div className="flex items-center gap-1">
          {modes.map((m) => (
            <button
              key={m}
              type="button"
              aria-label={m}
              onClick={() => setMode(m)}
              className={cn(
                "p-1 rounded-md transition-colors",
                mode === m
                  ? "bg-amber-500/20 text-amber-400"
                  : "text-neutral-400 hover:text-white"
              )}
            >
              {m === "Sunny" ? (
                <Sun className="size-3" />
              ) : m === "Rain" ? (
                <CloudRain className="size-3" />
              ) : (
                <Moon className="size-3" />
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 0, 2.75]} fov={40} ariaLabel="3D Weather Sun Cloud">
          <VelocityStudioLights accentColor="#f59e0b" />
          <WeatherScene mode={mode} />
        </Velocity3DCanvas>
      </div>

      <div className="text-[10px] text-neutral-400 flex justify-between">
        <span>Nagpur</span>
        <span>{mode}</span>
      </div>
    </VelocityWidget>
  )
}
