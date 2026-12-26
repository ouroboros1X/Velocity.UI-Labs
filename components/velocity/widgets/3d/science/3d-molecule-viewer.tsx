"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { OrbitControls } from "@react-three/drei"
import { FlaskConical } from "lucide-react"
import {
  VelocityWidget,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

const MOLECULES = [
  { name: "Water", formula: "H₂O", atoms: [[0, 0.2, 0, "#ef4444"], [-0.55, -0.25, 0, "#f8fafc"], [0.55, -0.25, 0, "#f8fafc"]] as const },
  { name: "Caffeine", formula: "C₈H₁₀N₄O₂", atoms: [[0, 0, 0, "#38bdf8"], [-0.5, 0.3, 0.2, "#10b981"], [0.5, 0.3, -0.2, "#ef4444"], [0, -0.5, 0.25, "#38bdf8"]] as const },
  { name: "Dopamine", formula: "C₈H₁₁NO₂", atoms: [[0, 0, 0, "#a855f7"], [0.45, 0.4, 0, "#38bdf8"], [-0.45, 0.25, 0.3, "#10b981"], [0.3, -0.45, -0.3, "#ef4444"]] as const },
]

function MoleculeScene({ idx }: { idx: number }) {
  const ref = React.useRef<THREE.Group>(null)
  const mol = MOLECULES[idx]
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.55
  })

  return (
    <group ref={ref}>
      {mol.atoms.map(([x, y, z, color], i) => (
        <mesh key={i} position={[x, y, z]}>
          <sphereGeometry args={[i === 0 ? 0.28 : 0.2, 18, 18]} />
          <meshStandardMaterial color={color} roughness={0.25} metalness={0.35} />
        </mesh>
      ))}
    </group>
  )
}

export interface ThreeDMoleculeViewerProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDMoleculeViewer({
  surface = "obsidian",
  className,
}: ThreeDMoleculeViewerProps) {
  const [idx, setIdx] = React.useState(1)
  const mol = MOLECULES[idx]

  return (
    <VelocityWidget
      size="sm"
      surface={surface}
      className={cn("p-3.5 justify-between overflow-hidden", className)}
    >
      <div className="flex items-center justify-between gap-1">
        <div className="flex items-center gap-1.5">
          <FlaskConical className="size-3.5 text-emerald-400" />
          <span className="text-[11px] font-medium text-neutral-400 truncate">
            {mol.name}
          </span>
        </div>
        <span className="text-[10px] font-mono text-emerald-400">{mol.formula}</span>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 0, 2.5]} fov={40} ariaLabel="3D Molecule Viewer">
          <VelocityStudioLights accentColor="#10b981" />
          <MoleculeScene idx={idx} />
          <OrbitControls enableZoom={false} enablePan={false} />
        </Velocity3DCanvas>
      </div>

      <div className="grid grid-cols-3 gap-1">
        {MOLECULES.map((m, i) => (
          <button
            key={m.name}
            type="button"
            onClick={() => setIdx(i)}
            className={cn(
              "rounded-md py-0.5 text-[9px] font-medium truncate transition-colors",
              i === idx ? "bg-emerald-500/20 text-emerald-400" : "text-neutral-400"
            )}
          >
            {m.name}
          </button>
        ))}
      </div>
    </VelocityWidget>
  )
}
