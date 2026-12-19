"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import Particles from "@/components/velocity/rb/particles"
export default function ParticlesDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <Particles />
    </VelocityViewportCanvas>
  )
}
