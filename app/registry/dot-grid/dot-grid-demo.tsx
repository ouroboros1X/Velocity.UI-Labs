"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import DotGrid from "@/components/velocity/rb/dot-grid"
export default function DotGridDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <DotGrid />
    </VelocityViewportCanvas>
  )
}
