"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { GitBranch } from "lucide-react"
import {
  VelocityWidget,
  Velocity3DCanvas,
  VelocityStudioLights,
  type VelocityWidgetSurface,
} from "../../_core"
import { cn } from "@/lib/utils"

const COMMITS = [
  { hash: "a1c9f2", branch: "main", msg: "init velocity 3d core", pos: [-1.1, 0, 0] as [number, number, number], color: "#10b981" },
  { hash: "b4e80d", branch: "main", msg: "register 150 bento tiles", pos: [-0.35, 0, 0] as [number, number, number], color: "#10b981" },
  { hash: "c7f12a", branch: "feat/widgets", msg: "add webgl context pool", pos: [0.35, 0.45, 0.25] as [number, number, number], color: "#38bdf8" },
  { hash: "d904eb", branch: "release/v2", msg: "ship 60 3d widgets", pos: [1.1, 0.05, 0] as [number, number, number], color: "#a855f7" },
]

function GitGraphScene({ active, setActive }: { active: number; setActive: (i: number) => void }) {
  const grp = React.useRef<THREE.Group>(null)
  const lineObj = React.useMemo(() => {
    const pts = [
      new THREE.Vector3(...COMMITS[0].pos),
      new THREE.Vector3(...COMMITS[1].pos),
      new THREE.Vector3(...COMMITS[3].pos),
      new THREE.Vector3(...COMMITS[1].pos),
      new THREE.Vector3(...COMMITS[2].pos),
      new THREE.Vector3(...COMMITS[3].pos),
    ]
    const g = new THREE.BufferGeometry().setFromPoints(pts)
    const m = new THREE.LineBasicMaterial({ color: "#475569" })
    return new THREE.Line(g, m)
  }, [])
  React.useEffect(() => {
    return () => {
      lineObj.geometry.dispose()
      ;(lineObj.material as THREE.Material).dispose()
    }
  }, [lineObj])

  useFrame(({ clock }) => {
    if (grp.current) grp.current.rotation.y = Math.sin(clock.elapsedTime * 0.45) * 0.14
  })

  return (
    <group ref={grp}>
      <primitive object={lineObj} />
      {COMMITS.map((c, i) => (
        <mesh
          key={c.hash}
          position={c.pos}
          onPointerOver={(e) => {
            e.stopPropagation()
            setActive(i)
          }}
          onClick={(e) => {
            e.stopPropagation()
            setActive(i)
          }}
        >
          <sphereGeometry args={[i === active ? 0.17 : 0.11, 16, 16]} />
          <meshStandardMaterial color={c.color} emissive={c.color} emissiveIntensity={i === active ? 0.8 : 0.3} />
        </mesh>
      ))}
    </group>
  )
}

export interface ThreeDGitBranchTreeProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDGitBranchTree({
  surface = "obsidian",
  className,
}: ThreeDGitBranchTreeProps) {
  const [active, setActive] = React.useState(3)
  const commit = COMMITS[active]

  return (
    <VelocityWidget
      size="md"
      surface={surface}
      className={cn("p-4 justify-between overflow-hidden", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-medium text-neutral-400">
          <GitBranch className="size-3.5 text-violet-400" />
          <span className="font-mono text-neutral-900 dark:text-white">{commit.branch}</span>
        </div>
        <span className="text-[10px] font-mono text-emerald-400">{commit.hash}</span>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 0.25, 2.75]} fov={40} ariaLabel="3D Git Branch Tree">
          <VelocityStudioLights accentColor={commit.color} />
          <GitGraphScene active={active} setActive={setActive} />
        </Velocity3DCanvas>
      </div>

      <div className="flex items-center justify-between gap-2 text-[10px]">
        <span className="font-mono text-neutral-400 truncate">{commit.msg}</span>
        <div className="flex gap-1 shrink-0">
          {COMMITS.map((c, i) => (
            <button
              key={c.hash}
              type="button"
              onClick={() => setActive(i)}
              className={cn(
                "px-1.5 py-0.5 rounded font-mono",
                i === active ? "bg-white/15 text-white" : "text-neutral-400"
              )}
            >
              {c.hash.slice(0, 4)}
            </button>
          ))}
        </div>
      </div>
    </VelocityWidget>
  )
}
