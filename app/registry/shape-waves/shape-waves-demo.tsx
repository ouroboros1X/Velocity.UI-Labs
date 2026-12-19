"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import ShapeWaves from "@/components/velocity/rb/shape-waves"
export default function ShapeWavesDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={false}>
      <ShapeWaves />
    </VelocityViewportCanvas>
  )
}
