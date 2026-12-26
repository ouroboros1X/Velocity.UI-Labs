"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { Lock, Unlock } from "lucide-react"
import {
  VelocityWidget,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

function PadlockScene({ locked }: { locked: boolean }) {
  const shackleRef = React.useRef<THREE.Mesh>(null)
  const lockRef = React.useRef<THREE.Group>(null)

  useFrame(({ clock }, delta) => {
    if (shackleRef.current) {
      shackleRef.current.position.y = THREE.MathUtils.lerp(
        shackleRef.current.position.y,
        locked ? 0.38 : 0.68,
        Math.min(1, delta * 10)
      )
    }
    if (lockRef.current) {
      lockRef.current.rotation.y = Math.sin(clock.elapsedTime * 0.8) * 0.25
    }
  })

  return (
    <group ref={lockRef}>
      <mesh position={[0, -0.22, 0]}>
        <boxGeometry args={[1.05, 0.92, 0.42]} />
        <meshStandardMaterial color="#334155" metalness={0.85} roughness={0.22} />
      </mesh>
      <mesh position={[0, -0.2, 0.22]}>
        <cylinderGeometry args={[0.1, 0.1, 0.04, 16]} />
        <meshBasicMaterial color={locked ? "#10b981" : "#f59e0b"} />
      </mesh>
      <mesh ref={shackleRef} position={[0, 0.38, 0]}>
        <torusGeometry args={[0.32, 0.08, 16, 32, Math.PI]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.92} roughness={0.15} />
      </mesh>
    </group>
  )
}

export interface ThreeDEncryptionPadlockProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDEncryptionPadlock({
  surface = "obsidian",
  className,
}: ThreeDEncryptionPadlockProps) {
  const [locked, setLocked] = React.useState(true)

  return (
    <VelocityWidget
      size="sm"
      surface={surface}
      onClick={() => setLocked((l) => !l)}
      className={cn("p-3.5 justify-between overflow-hidden cursor-pointer", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          {locked ? (
            <Lock className="size-3.5 text-emerald-400" />
          ) : (
            <Unlock className="size-3.5 text-amber-400" />
          )}
          <span className="text-[11px] font-medium text-neutral-400">Vault</span>
        </div>
        <span className={cn("text-[10px] font-mono", locked ? "text-emerald-400" : "text-amber-400")}>
          {locked ? "AES-256" : "Unlocked"}
        </span>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 0.1, 2.75]} fov={40} ariaLabel="3D Encryption Padlock">
          <VelocityStudioLights accentColor={locked ? "#10b981" : "#f59e0b"} />
          <PadlockScene locked={locked} />
        </Velocity3DCanvas>
      </div>
    </VelocityWidget>
  )
}
