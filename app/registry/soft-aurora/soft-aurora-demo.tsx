"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import SoftAurora from "@/components/velocity/rb/soft-aurora"
export default function SoftAuroraDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <SoftAurora />
    </VelocityViewportCanvas>
  )
}
