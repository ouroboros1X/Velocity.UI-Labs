"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { Mic } from "lucide-react"
import {
  VelocityWidget,
  VelocityWidgetBadge,
  Velocity3DCanvas,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

type OrbMode = "Idle" | "Listening" | "Thinking"

const VERT = `
uniform float uTime;
uniform float uAmp;
varying vec3 vNormal;
varying float vDisp;
void main() {
  vNormal = normal;
  float n = sin(position.x * 3.5 + uTime * 2.2) * cos(position.y * 3.5 + uTime * 1.8) * sin(position.z * 3.5 + uTime * 2.5);
  vDisp = n;
  vec3 displaced = position + normal * (n * uAmp);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
}
`

const FRAG = `
uniform vec3 uColorA;
uniform vec3 uColorB;
varying vec3 vNormal;
varying float vDisp;
void main() {
  float fresnel = pow(1.0 - abs(vNormal.z), 2.0);
  vec3 col = mix(uColorA, uColorB, 0.5 + vDisp * 1.8 + fresnel * 0.6);
  gl_FragColor = vec4(col, 1.0);
}
`

function VoiceOrbMesh({ mode }: { mode: OrbMode }) {
  const meshRef = React.useRef<THREE.Mesh>(null)
  const uniforms = React.useMemo(
    () => ({
      uTime: { value: 0 },
      uAmp: { value: 0.1 },
      uColorA: { value: new THREE.Color("#10b981") },
      uColorB: { value: new THREE.Color("#38bdf8") },
    }),
    []
  )

  useFrame(({ clock }, delta) => {
    const targetAmp = mode === "Thinking" ? 0.24 : mode === "Listening" ? 0.17 : 0.08
    const speed = mode === "Thinking" ? 2.1 : mode === "Listening" ? 1.5 : 0.75
    uniforms.uTime.value += delta * speed
    uniforms.uAmp.value = THREE.MathUtils.lerp(uniforms.uAmp.value, targetAmp, delta * 6)
    uniforms.uColorA.value.set(mode === "Thinking" ? "#8b5cf6" : "#10b981")
    uniforms.uColorB.value.set(mode === "Listening" ? "#38bdf8" : "#22d3ee")
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.45
      meshRef.current.position.y = Math.sin(clock.elapsedTime * 1.4) * 0.05
    }
  })

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[0.92, 5]} />
      <shaderMaterial vertexShader={VERT} fragmentShader={FRAG} uniforms={uniforms} />
    </mesh>
  )
}

export interface ThreeDAiVoiceOrbProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDAiVoiceOrb({
  surface = "obsidian",
  className,
}: ThreeDAiVoiceOrbProps) {
  const [mode, setMode] = React.useState<OrbMode>("Listening")
  const cycle = () =>
    setMode((m) => (m === "Idle" ? "Listening" : m === "Listening" ? "Thinking" : "Idle"))

  return (
    <VelocityWidget
      size="sm"
      surface={surface}
      onClick={cycle}
      className={cn("p-3.5 justify-between overflow-hidden cursor-pointer", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Mic className="size-3.5 text-cyan-400" />
          <span className="text-[11px] font-medium text-neutral-400">Voice AI</span>
        </div>
        <VelocityWidgetBadge className="text-cyan-400 border-cyan-500/25 bg-cyan-500/10">
          {mode}
        </VelocityWidgetBadge>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 0, 2.75]} fov={42} ariaLabel="3D AI Voice Orb">
          <VoiceOrbMesh mode={mode} />
        </Velocity3DCanvas>
      </div>

      <div className="text-[10px] text-neutral-400 text-center">Click orb to cycle state</div>
    </VelocityWidget>
  )
}
