"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import Lightning from "@/components/velocity/rb/lightning"
export default function LightningDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <Lightning />
    </VelocityViewportCanvas>
  )
}
