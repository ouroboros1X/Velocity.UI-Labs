"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import GradientASCII from "@/components/velocity/rb/gradient-ascii"
export default function GradientASCIIDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <GradientASCII />
    </VelocityViewportCanvas>
  )
}
