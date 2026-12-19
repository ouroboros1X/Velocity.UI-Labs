"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import ColorBends from "@/components/velocity/rb/color-bends"
export default function ColorBendsDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <ColorBends />
    </VelocityViewportCanvas>
  )
}
