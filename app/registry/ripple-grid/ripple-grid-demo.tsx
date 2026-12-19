"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import { RippleGrid as RippleGrid } from "@/components/velocity/rb/ripple-grid"
export default function RippleGridDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <RippleGrid />
    </VelocityViewportCanvas>
  )
}
