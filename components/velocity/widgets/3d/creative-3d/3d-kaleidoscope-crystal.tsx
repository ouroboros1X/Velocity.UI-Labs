"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { Gem } from "lucide-react"
import {
  VelocityWidget,
  Velocity3DCanvas,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

const FRESNEL_VERT = `
varying vec3 vNormal;
varying vec3 vViewPos;
void main() {
  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  vNormal = normalize(normalMatrix * normal);
  vViewPos = -mvPos.xyz;
  gl_Position = projectionMatrix * mvPos;
}
`

const FRESNEL_FRAG = `
uniform float uTime;
varying vec3 vNormal;
varying vec3 vViewPos;
void main() {
  float f = pow(1.0 - max(0.0, dot(normalize(vNormal), normalize(vViewPos))), 1.8);
  vec3 c1 = vec3(0.06, 0.72, 0.51);
  vec3 c2 = vec3(0.66, 0.33, 0.97);
  vec3 c3 = vec3(0.22, 0.74, 0.97);
  float wave = 0.5 + 0.5 * sin(uTime * 1.4 + vNormal.x * 4.0);
  vec3 col = mix(mix(c1, c2, wave), c3, f);
  gl_FragColor = vec4(col * (0.65 + f * 0.8), 1.0);
}
`

function CrystalScene({ hovered }: { hovered: boolean }) {
  const ref = React.useRef<THREE.Mesh>(null)
  const uniforms = React.useMemo(() => ({ uTime: { value: 0 } }), [])

  useFrame((_, delta) => {
    const rate = hovered ? 1.8 : 0.6
    uniforms.uTime.value += delta * rate
    if (ref.current) {
      ref.current.rotation.y += delta * rate
      ref.current.rotation.x += delta * rate * 0.45
    }
  })

  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[0.92, 0]} />
      <shaderMaterial vertexShader={FRESNEL_VERT} fragmentShader={FRESNEL_FRAG} uniforms={uniforms} />
    </mesh>
  )
}

export interface ThreeDKaleidoscopeCrystalProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDKaleidoscopeCrystal({
  surface = "obsidian",
  className,
}: ThreeDKaleidoscopeCrystalProps) {
  const [hovered, setHovered] = React.useState(false)

  return (
    <VelocityWidget
      size="sm"
      surface={surface}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      className={cn("p-3.5 justify-between overflow-hidden", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Gem className="size-3.5 text-violet-400" />
          <span className="text-[11px] font-medium text-neutral-400">Fresnel Gem</span>
        </div>
        <span className="text-[10px] text-violet-400">GLSL</span>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 0, 2.75]} fov={40} ariaLabel="3D Kaleidoscope Crystal">
          <CrystalScene hovered={hovered} />
        </Velocity3DCanvas>
      </div>
    </VelocityWidget>
  )
}
