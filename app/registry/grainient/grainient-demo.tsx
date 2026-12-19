"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import Grainient from "@/components/velocity/rb/grainient"
export default function GrainientDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <Grainient />
    </VelocityViewportCanvas>
  )
}
