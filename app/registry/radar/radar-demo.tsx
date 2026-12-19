"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import Radar from "@/components/velocity/rb/radar"
export default function RadarDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <Radar />
    </VelocityViewportCanvas>
  )
}
