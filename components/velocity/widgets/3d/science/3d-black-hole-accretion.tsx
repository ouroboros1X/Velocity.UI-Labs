"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { CircleDot } from "lucide-react"
import {
  VelocityWidget,
  Velocity3DCanvas,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

const DISK_VERT = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`

const DISK_FRAG = `
uniform float uTime;
varying vec2 vUv;
void main() {
  vec2 centered = vUv - 0.5;
  float r = length(centered) * 2.0;
  float angle = atan(centered.y, centered.x);
  float swirl = sin(angle * 4.0 + r * 10.0 - uTime * 3.0) * 0.5 + 0.5;
  float ring = smoothstep(0.32, 0.48, r) * (1.0 - smoothstep(0.75, 1.0, r));
  vec3 col = mix(vec3(0.98, 0.45, 0.1), vec3(0.55, 0.25, 0.95), swirl);
  gl_FragColor = vec4(col * ring * 1.4, ring);
}
`

function BlackHoleScene({ speed }: { speed: number }) {
  const uniforms = React.useMemo(() => ({ uTime: { value: 0 } }), [])
  useFrame((_, delta) => {
    uniforms.uTime.value += delta * speed
  })

  return (
    <group rotation={[0.55, 0, -0.18]}>
      <mesh>
        <sphereGeometry args={[0.42, 32, 32]} />
        <meshBasicMaterial color="#020203" />
      </mesh>
      <mesh>
        <torusGeometry args={[0.47, 0.025, 14, 48]} />
        <meshBasicMaterial color="#fb923c" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.6, 2.6]} />
        <shaderMaterial
          vertexShader={DISK_VERT}
          fragmentShader={DISK_FRAG}
          uniforms={uniforms}
          transparent
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  )
}

export interface ThreeDBlackHoleAccretionProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDBlackHoleAccretion({
  surface = "obsidian",
  className,
}: ThreeDBlackHoleAccretionProps) {
  const [hyper, setHyper] = React.useState(false)

  return (
    <VelocityWidget
      size="md"
      surface={surface}
      onClick={() => setHyper((h) => !h)}
      className={cn("p-4 justify-between overflow-hidden cursor-pointer", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-medium text-neutral-400">
          <CircleDot className="size-3.5 text-orange-400" />
          <span>Singularity Accretion</span>
        </div>
        <span className="text-[10px] font-mono text-orange-400">
          {hyper ? "Relativistic 2.5×" : "Event Horizon 1×"}
        </span>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 0.6, 2.5]} fov={40} ariaLabel="3D Black Hole Accretion">
          <BlackHoleScene speed={hyper ? 2.5 : 1} />
        </Velocity3DCanvas>
      </div>
    </VelocityWidget>
  )
}
