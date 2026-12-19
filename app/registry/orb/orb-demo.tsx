"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import Orb from "@/components/velocity/rb/orb"
export default function OrbDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <Orb />
    </VelocityViewportCanvas>
  )
}
