"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import StarBorder from "@/components/velocity/rb/star-border"
export default function StarBorderDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={false}>
      <StarBorder />
    </VelocityViewportCanvas>
  )
}
