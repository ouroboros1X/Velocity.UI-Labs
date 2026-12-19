"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import LineSpiral from "@/components/velocity/rb/line-spiral"
export default function LineSpiralDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <LineSpiral />
    </VelocityViewportCanvas>
  )
}
