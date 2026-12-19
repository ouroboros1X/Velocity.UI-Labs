"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import Strands from "@/components/velocity/rb/strands"
export default function StrandsDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <Strands />
    </VelocityViewportCanvas>
  )
}
