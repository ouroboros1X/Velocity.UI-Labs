"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import LightRays from "@/components/velocity/rb/light-rays"
export default function LightRaysDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <LightRays />
    </VelocityViewportCanvas>
  )
}
