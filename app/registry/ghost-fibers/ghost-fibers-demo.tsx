"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import GhostFibers from "@/components/velocity/rb/ghost-fibers"
export default function GhostFibersDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <GhostFibers />
    </VelocityViewportCanvas>
  )
}
