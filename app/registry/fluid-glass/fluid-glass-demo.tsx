"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import FluidGlass from "@/components/velocity/rb/fluid-glass"
export default function FluidGlassDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <FluidGlass />
    </VelocityViewportCanvas>
  )
}
