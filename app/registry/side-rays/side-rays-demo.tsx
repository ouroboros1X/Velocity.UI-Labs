"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import SideRays from "@/components/velocity/rb/side-rays"
export default function SideRaysDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <SideRays />
    </VelocityViewportCanvas>
  )
}
