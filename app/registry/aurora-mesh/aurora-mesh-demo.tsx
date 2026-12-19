"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import Aurora from "@/components/velocity/rb/aurora-mesh"
export default function AuroraDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <Aurora />
    </VelocityViewportCanvas>
  )
}
