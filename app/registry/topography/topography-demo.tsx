"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import Topography from "@/components/velocity/rb/topography"
export default function TopographyDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <Topography />
    </VelocityViewportCanvas>
  )
}
