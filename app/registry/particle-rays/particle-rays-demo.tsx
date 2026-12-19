"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import ParticleRays from "@/components/velocity/rb/particle-rays"
export default function ParticleRaysDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <ParticleRays />
    </VelocityViewportCanvas>
  )
}
