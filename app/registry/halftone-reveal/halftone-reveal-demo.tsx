"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import HalftoneReveal from "@/components/velocity/rb/halftone-reveal"
export default function HalftoneRevealDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <HalftoneReveal />
    </VelocityViewportCanvas>
  )
}
